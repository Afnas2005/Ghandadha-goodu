import fs from "node:fs";

const sqlPath = new URL("../wp-migration-source/u229241796_nliDc.sql", import.meta.url);
const sql = fs.readFileSync(sqlPath, "utf8");

function extractInsertBlocks(table) {
  const blocks = [];
  const marker = `INSERT INTO \`${table}\``;
  let index = 0;
  while ((index = sql.indexOf(marker, index)) !== -1) {
    const end = sql.indexOf(";\n", index);
    if (end === -1) break;
    blocks.push(sql.slice(index, end + 1));
    index = end + 2;
  }
  return blocks;
}

function parseTuples(valuesSql) {
  const tuples = [];
  let tuple = [];
  let token = "";
  let inString = false;
  let escape = false;
  let depth = 0;

  for (let i = 0; i < valuesSql.length; i++) {
    const char = valuesSql[i];

    if (inString) {
      if (escape) {
        token += char;
        escape = false;
      } else if (char === "\\") {
        escape = true;
      } else if (char === "'") {
        inString = false;
      } else {
        token += char;
      }
      continue;
    }

    if (char === "'") {
      inString = true;
      continue;
    }

    if (char === "(") {
      if (depth === 0) {
        tuple = [];
        token = "";
      } else {
        token += char;
      }
      depth++;
      continue;
    }

    if (char === ")") {
      depth--;
      if (depth === 0) {
        tuple.push(cleanToken(token));
        tuples.push(tuple);
        token = "";
      } else {
        token += char;
      }
      continue;
    }

    if (char === "," && depth === 1) {
      tuple.push(cleanToken(token));
      token = "";
      continue;
    }

    if (depth > 0) token += char;
  }

  return tuples;
}

function cleanToken(token) {
  const value = token.trim();
  if (value.toUpperCase() === "NULL") return null;
  return value
    .replace(/\\r/g, "\\r")
    .replace(/\\n/g, "\\n")
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, "\\");
}

function extractTable(table, columns) {
  return extractInsertBlocks(table).flatMap((block) => {
    const values = block.slice(block.indexOf(" VALUES") + 7, -1);
    return parseTuples(values).map((row) =>
      Object.fromEntries(columns.map((column, index) => [column, row[index]])),
    );
  });
}

const posts = extractTable("wp_posts", [
  "ID",
  "post_author",
  "post_date",
  "post_date_gmt",
  "post_content",
  "post_title",
  "post_excerpt",
  "post_status",
  "comment_status",
  "ping_status",
  "post_password",
  "post_name",
  "to_ping",
  "pinged",
  "post_modified",
  "post_modified_gmt",
  "post_content_filtered",
  "post_parent",
  "guid",
  "menu_order",
  "post_type",
  "post_mime_type",
  "comment_count",
]);

const postmeta = extractTable("wp_postmeta", ["meta_id", "post_id", "meta_key", "meta_value"]);
const metaByPost = new Map();
for (const meta of postmeta) {
  if (!metaByPost.has(meta.post_id)) metaByPost.set(meta.post_id, {});
  metaByPost.get(meta.post_id)[meta.meta_key] = meta.meta_value;
}

const publicPosts = posts
  .filter((post) => post.post_status === "publish" && ["page", "post"].includes(post.post_type))
  .map((post) => ({
    id: Number(post.ID),
    type: post.post_type,
    title: post.post_title,
    slug: post.post_name,
    date: post.post_date,
    contentText: post.post_content.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 500),
    elementorDataSample: metaByPost.get(post.ID)?._elementor_data?.slice(0, 600) ?? "",
  }))
  .sort((a, b) => a.id - b.id);

function stripHtml(value) {
  return String(value ?? "")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;|â€™/g, "'")
    .replace(/&#8211;|â€“/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function walkElements(elements, output) {
  for (const element of elements ?? []) {
    const settings = element.settings ?? {};
    if (element.elType === "widget") {
      const type = element.widgetType;
      for (const key of ["title", "editor", "text", "button_text", "description_text", "tab_title"]) {
        if (settings[key]) {
          const text = stripHtml(settings[key]);
          if (text) output.text.push({ type, key, text });
        }
      }
      for (const key of ["image", "background_image", "selected_icon"]) {
        if (settings[key]?.url) output.images.push({ type, key, url: settings[key].url });
      }
      if (Array.isArray(settings.gallery)) {
        for (const item of settings.gallery) if (item?.url) output.images.push({ type, key: "gallery", url: item.url });
      }
      if (Array.isArray(settings.galleries)) {
        for (const gallery of settings.galleries) {
          for (const item of gallery.multiple_gallery ?? []) {
            if (item?.url) output.images.push({ type, key: gallery.gallery_title ?? "gallery", url: item.url });
          }
        }
      }
      if (Array.isArray(settings.tabs)) {
        for (const tab of settings.tabs) {
          const title = stripHtml(tab.tab_title);
          const content = stripHtml(tab.tab_content);
          if (title || content) output.text.push({ type, key: "tab", text: [title, content].filter(Boolean).join(": ") });
        }
      }
      if (Array.isArray(settings.icon_list)) {
        for (const item of settings.icon_list) {
          const text = stripHtml(item.text);
          if (text) output.text.push({ type, key: "icon_list", text });
        }
      }
    }

    for (const key of ["background_image"]) {
      if (settings[key]?.url) output.images.push({ type: element.elType, key, url: settings[key].url });
    }

    walkElements(element.elements, output);
  }
}

const elementorPages = publicPosts
  .map((post) => {
    const raw = metaByPost.get(String(post.id))?._elementor_data;
    const output = { id: post.id, title: post.title, slug: post.slug, text: [], images: [] };
    if (raw) {
      try {
        walkElements(JSON.parse(raw), output);
      } catch (error) {
        output.error = error.message;
      }
    }
    return output;
  })
  .filter((page) => page.text.length || page.images.length || page.error);

const attachments = posts
  .filter((post) => post.post_type === "attachment" && /^image\//.test(post.post_mime_type ?? ""))
  .map((post) => ({
    id: Number(post.ID),
    title: post.post_title,
    url: post.guid,
    mime: post.post_mime_type,
    parent: Number(post.post_parent),
  }))
  .sort((a, b) => a.id - b.id);

fs.mkdirSync(new URL("../src-data", import.meta.url), { recursive: true });
fs.writeFileSync(new URL("../src-data/wp-pages.json", import.meta.url), JSON.stringify(publicPosts, null, 2));
fs.writeFileSync(new URL("../src-data/wp-images.json", import.meta.url), JSON.stringify(attachments, null, 2));
fs.writeFileSync(new URL("../src-data/elementor-pages.json", import.meta.url), JSON.stringify(elementorPages, null, 2));

console.log(`pages/posts: ${publicPosts.length}`);
for (const post of publicPosts) {
  console.log(`${post.id}\t${post.type}\t/${post.slug || ""}\t${post.title}`);
}
console.log(`images: ${attachments.length}`);
