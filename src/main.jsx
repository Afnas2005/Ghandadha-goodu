import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const asset = (path) => `/assets/${path}`;
const siteName = "Gandhada Goodu Resort";
const callNumber = "+919845369644";
const whatsAppNumber = "917760595700";
const bookingUrl = "https://be.aiosell.com/book/631da70f3d";
const eventWhatsAppNumber = "917760595700";

const nav = [
  ["Home", "/"],
  ["Accommodation", "/accommodation"],
  ["Dining", "/dining"],
  ["Gallery", "/gallery"],
  ["Celebrations", "/wedding-events"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

const heroSlides = [
  "optimized/hero-1.jpg",
  "optimized/hero-2.jpg",
];

const rooms = [
  {
    name: "Godavari",
    title: "Four Sharing Pool View",
    description:
      "Front portico, two king-sized beds, one attached washroom, and space for a minimum of four adults.",
    image: "2026/gallery-godavari/godavari-1.jpg",
    gallery: [
      "2024/10/Copy-of-IMG_9368-scaled-1.jpg",
      "2024/10/IMG_9019-scaled-1.jpg",
      "2024/10/IMG_8991-scaled-1.jpg",
      "2024/10/IMG_9022-scaled-1.jpg",
    ],
  },
  {
    name: "Kaveri",
    title: "Four Sharing Pool View",
    description:
      "Two pool-front balconies, two king-sized beds, one attached washroom, and space for a minimum of four adults.",
    image: "2026/gallery-kaveri/kaveri-1.jpg",
    gallery: [
      "2024/08/b20f8a6f-c109-4b36-9dee-3320abebbb70-scaled-1.jpg",
      "2024/08/b9691103-b328-4697-b007-be414350eb9c-scaled-1.jpg",
      "2024/10/IMG_9370-1-scaled-1.jpg",
      "2024/10/IMG_9368-scaled-1.jpg",
    ],
  },
  {
    name: "Narmada",
    title: "Two Sharing Pool View",
    description:
      "One king sized bed with two balconies, one facing the pool and the other facing the garden.",
    image: "2024/10/IMG_9418-scaled-1.jpg",
    gallery: [
      "2024/10/IMG_9428-scaled-1.jpg",
      "2024/10/IMG_9440-scaled-1.jpg",
      "2024/10/IMG_9441-scaled-1.jpg",
      "2024/10/IMG_9446-scaled-1.jpg",
    ],
  },
  {
    name: "Ganga",
    title: "Eight Sharing Dormitories",
    gallerySlug: "ganga-tunga-eight-sharing",
    description:
      "Four king sized beds with a front portico and one attached washroom for larger groups.",
    image: "2026/Ganga Main image.jpeg",
    gallery: [
      "2024/10/IMG_9274-2-scaled-1.jpg",
      "2024/10/IMG_9271-scaled-1.jpg",
      "2024/10/IMG_9286-1-scaled-1.jpg",
      "2024/10/IMG_9285-1-scaled-1.jpg",
    ],
  },
  {
    name: "Tunga",
    title: "Eight Sharing Dormitories",
    gallerySlug: "ganga-tunga-eight-sharing",
    description:
      "Four king sized beds with a front portico and one attached washroom for larger groups.",
    image: "2026/Tunga main image.jpeg",
    gallery: [
      "2024/10/Copy-of-Copy-of-IMG_9274-2-1-scaled-1.jpg",
      "2024/10/Copy-of-IMG_9271-scaled-1.jpg",
      "2024/10/IMG_9285-scaled-1.jpg",
      "2024/10/IMG_9286-scaled-1.jpg",
    ],
  },
  {
    name: "Garden Front",
    title: "Garden front two sharing",
    gallerySlug: "garden-front-couple-cottage",
    description:
      "A comfortable two-sharing room with garden-front views and air-conditioned comfort.",
    image: "2026/gallery-garden-front/garden-front-1.jpg",
    gallery: ["2025/04/DSC_0396-scaled.jpg", "2025/04/IMG_6945.jpg", "2025/04/IMG_9358.jpg"],
  },
];

const amenities = [
  ["Air Conditioning", "cool"],
  ["Flat Screen TV", "tv"],
  ["Complimentary Wifi", "wifi"],
  ["Pool Access", "pool"],
];

const galleryPaths = (folder, prefix, count) =>
  Array.from({ length: count }, (_, index) => `2026/${folder}/${prefix}-${index + 1}.jpg`);

const galleryVideo = (src, title) => ({ type: "video", src, title });

const galleryGroups = [
  [
    "Property Images",
    galleryPaths("gallery-property", "property", 34).filter(
      (image) => !image.endsWith("property-8.jpg") && !image.endsWith("property-34.jpg")
    ),
  ],
  [
    "Godavari",
    [
      galleryVideo("2026/gallery-videos/godavari-video-1.mp4", "Godavari video 1"),
      galleryVideo("2026/gallery-videos/godavari-video-2.mp4", "Godavari video 2"),
      ...galleryPaths("gallery-godavari", "godavari", 32),
    ],
  ],
  [
    "Kaveri",
    [
      galleryVideo("2026/gallery-videos/kaveri-video-1.mp4", "Kaveri video 1"),
      galleryVideo("2026/gallery-videos/kaveri-video-2.mp4", "Kaveri video 2"),
      galleryVideo("2026/gallery-videos/kaveri-video-3.mp4", "Kaveri video 3"),
      ...galleryPaths("gallery-kaveri", "kaveri", 43).filter((image) => !image.endsWith("kaveri-41.jpg")),
    ],
  ],
  [
    "Narmada",
    [
      galleryVideo("2026/gallery-videos/narmada-video-1.mp4", "Narmada video 1"),
      galleryVideo("2026/gallery-videos/narmada-video-2.mp4", "Narmada video 2"),
      galleryVideo("2026/gallery-videos/narmada-video-3.mp4", "Narmada video 3"),
      ...rooms[2].gallery,
      "2024/10/IMG_9418-scaled-1.jpg",
      "2024/10/IMG_9417-scaled-1.jpg",
    ],
  ],
  [
    "Ganga, Tunga (Eight sharing)",
    [
      galleryVideo("2026/gallery-videos/eight-sharing-video-1.mp4", "Ganga Tunga eight sharing video 1"),
      ...galleryPaths("gallery-ganga-tunga", "ganga-tunga", 43),
    ],
  ],
  ["Garden Front Couple Cottage", galleryPaths("gallery-garden-front", "garden-front", 60)],
  [
    "Food and Celebrations",
    [
      "2024/08/IMG_4496.jpg",
      "2024/08/IMG_4497.jpg",
      "2026/gallery-food-celebrations/food-celebrations-1.png",
      ...Array.from(
        { length: 6 },
        (_, index) => `2026/gallery-food-celebrations/food-celebrations-${index + 2}.jpg`
      ),
    ],
  ],
];

const blogMedia = [
  {
    type: "video",
    src: "2026/stories-blogs/stories-blog-3.mp4",
    title: "Stories and blogs video 3",
  },
  {
    type: "video",
    src: "2026/blogs/drive-video-1.mp4",
    title: "Resort video 1",
  },
  { type: "video", src: "2026/blogs/drive-media-1.mp4", title: "Resort video 3" },
  {
    type: "video",
    src: "2026/stories-blogs/stories-blog-1.mp4",
    title: "Stories and blogs video 1",
  },
  {
    type: "video",
    src: "2026/stories-blogs/stories-blog-2.mp4",
    title: "Stories and blogs video 2",
  },
  {
    type: "video",
    src: "2026/stories-blogs/stories-blog-4.mp4",
    title: "Stories and blogs video 4",
  },
  {
    type: "video",
    src: "2026/blogs/drive-video-2.mp4",
    title: "Resort video 2",
  },
];

const customerVideos = [
  { type: "video", src: "2026/customers/customer-video-1.mp4", title: "Customer video 1" },
  { type: "video", src: "2026/customers/customer-video-2.mp4", title: "Customer video 2" },
  { type: "video", src: "2026/customers/customer-video-3.mp4", title: "Customer video 3" },
];

const googleReviewsUrl =
  "https://www.google.com/search?q=gandhada+goodu+resort&sca_esv=cddd62cdcec56474&sxsrf=APpeQnul1qWTE2ddLQ3vxZvHPhcqJQCp5g%3A1784271822595&source=hp&ei=ztNZavj5IbvO0PEPvs_-6A8&iflsig=ABILxe8AAAAAalnh3i0HjDl08Jdz43L8lJsTHxlEzTse&gs_ssp=eJzj4tVP1zc0zC4oKEoyNU4zYLRSNagwTkpMNbW0tDRPNTIzNDeytDKosExNTbSwMDMxNrQwSTIxTvMSTU_MS8lITElUSM_PTylVKEotzi8qAQBM3hcZ&oq=gandhada+goodu+&gs_lp=Egdnd3Mtd2l6Ig9nYW5kaGFkYSBnb29kdSAqAggBMgUQABiABDIUEC4YgAQYxwEYrwEYmAUYmgUYjgUyBRAAGIAEMgUQABiABDIFEAAYgAQyBhAAGBYYHjIGEAAYFhgeMgYQABgWGB4yBhAAGBYYHjIGEAAYFhgeSPNNUPYKWPhAcAF4AJABAJgB2AGgAasTqgEGMC4xMy4yuAEByAEA-AEBmAIQoALeE6gCCsICChAAGAMYjwEY6gLCAgoQLhgDGI8BGOoCwgILEAAYgAQYsQMYgwHCAhEQLhiABBixAxiDARjHARjRA8ICCBAAGIAEGLEDwgIOEC4YgwEYsQMYgAQYigXCAg4QLhiABBiKBRiNBhixA8ICCBAuGIAEGLEDwgILEC4YgAQYsQMYgwHCAggQLhixAxiABMICBRAuGIAEwgIUEC4YrwEYxwEYgAQYmAUYmgUYjgWYAwXxBZPoQcRUweqYkgcGMS4xMy4yoAeNnAGyBwYwLjEzLjK4B9kTwgcGMC4xNS4xyAcggAgB&sclient=gws-wiz";
const mapUrl = "https://www.google.com/maps/search/?api=1&query=Gandhada+Goodu+Resort+Kanakapura";
const facebookUrl = "https://www.facebook.com/gandhadagooduretreat";
const instagramUrl = "https://www.instagram.com/gandhadagoodu?igsh=MWMzM2Q2bzd5aG12cA%3D%3D&utm_source=qr";
const youtubeUrl = "https://www.youtube.com/@gandhadagoodu";
const emailAddress = "gandhadagoodu.r@gmail.com";
const address = "Gandhada Goodu Resort, Aralalu Village, Torebekuppe, Kanakapura, Karnataka 562117, India";

const reviews = [
  {
    name: "Dilip B",
    meta: "2 months ago on Google",
    rating: "5/5",
    text:
      "We had a great time here! Visited last Sunday - even though we were a bit late, they kept lunch in our room for us, which was really nice. Super good hospitality.",
  },
  {
    name: "Vasu Devan",
    meta: "6 months ago on Google",
    rating: "5/5",
    text:
      "Just serene and soul satisfying experience. This place is beautiful and what makes it even more attractive is the food, service and the people. Everything was just about right.",
  },
  {
    name: "Yashwanth Raj",
    meta: "3 months ago on Google",
    rating: "5/5",
    text:
      "Had an amazing stay at this resort! The staff were welcoming, the rooms spotless and comfortable, and the surroundings absolutely beautiful. The food was delicious with plenty of variety.",
  },
  {
    name: "kasi prasath",
    meta: "9 months ago on Google",
    rating: "5/5",
    text:
      "We had a wonderful stay at this resort. Spacious and clean rooms, neat bathrooms, and a perfectly maintained swimming pool with villa pool views made it great value for money.",
  },
  {
    name: "Prajith K Prakash",
    meta: "6 months ago on Google",
    rating: "5/5",
    text:
      "Best resort in Kanakapura, enjoyed time with friends and family. So neat and clean, well maintained property. Awesome food and amazing ambiance along with wonderful service.",
  },
  {
    name: "Guru Siddarth. J",
    meta: "10 months ago on Google",
    rating: "4/5",
    text:
      "Very good resort and definitely worth every penny. Good food, spacious rooms, good amenities, well maintained pool, and excellent service. I definitely recommend the resort.",
  },
];

function App() {
  const [path, setPath] = useState(normalizePath(window.location.pathname));

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [path]);

  useEffect(() => {
    if (!window.location.hash) return;
    const targetId = window.location.hash.slice(1);
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [path]);

  const Page = useMemo(() => {
    switch (path) {
      case "/accommodation":
      case "/accomadation":
        return Accommodation;
      case "/dining":
        return Dining;
      case "/gallery":
        return Gallery;
      case "/wedding-events":
        return Weddings;
      case "/about":
      case "/about-us":
        return About;
      case "/contact":
      case "/contact-us":
        return Contact;
      default:
        return Home;
    }
  }, [path]);

  function go(event, href) {
    event.preventDefault();
    window.history.pushState({}, "", href);
    setPath(normalizePath(href));
    if (href.includes("#")) {
      const targetId = href.split("#")[1];
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 0);
    }
  }

  return (
    <>
      <Header path={path} go={go} />
      <main>
        <Page go={go} />
      </main>
      <FloatingContact />
      <Footer go={go} />
    </>
  );
}

function normalizePath(path) {
  const cleanPath = (path || "").split("#")[0].split("?")[0];
  if (!cleanPath || cleanPath === "/home") return "/";
  return cleanPath.replace(/\/$/, "") || "/";
}

function Header({ path, go }) {
  return (
    <header className="site-header">
      <a href="/" className="brand" onClick={(event) => go(event, "/")}>
        <img src={asset("2026/Logo.PNG")} alt="" />
        <span>
          <strong>Gandhada Goodu</strong>
          <small>Resort</small>
        </span>
      </a>
      <nav>
        {nav.map(([label, href]) => (
          <a
            key={href}
            href={href}
            className={normalizePath(href) === path ? "active" : ""}
            onClick={(event) => go(event, href)}
          >
            {label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href={bookingUrl} target="_blank" rel="noreferrer">Book Now</a>
    </header>
  );
}

function FloatingContact() {
  return (
    <>
      <a
        className="float-contact float-whatsapp"
        href={`https://wa.me/${whatsAppNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
      >
        <WhatsAppIcon />
        <span className="sr-only">WhatsApp</span>
      </a>
      <a className="float-contact float-call" href={`tel:${callNumber}`} aria-label="Call Gandhada Goodu Resort" title="Call">
        <PhoneIcon />
        <span className="sr-only">Call</span>
      </a>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.2 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.3 19.3 0 0 1-6-6A19.8 19.8 0 0 1 .3 4.2 2 2 0 0 1 2.3 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L6.3 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a9.8 9.8 0 0 0-8.4 14.9L2.4 22l5.3-1.2A9.8 9.8 0 1 0 12 2Zm0 1.9a7.9 7.9 0 0 1 6.7 12.1 7.9 7.9 0 0 1-9.6 2.8l-.4-.2-3.2.8.8-3.1-.2-.4A7.9 7.9 0 0 1 12 3.9Zm-3.4 4c-.2 0-.5.1-.8.4-.3.4-1 1-1 2.3s1 2.7 1.1 2.9c.1.2 1.9 3.1 4.8 4.2 2.4 1 2.9.8 3.4.8.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.1-1.3l-.5-.3-1.8-.9c-.3-.1-.5-.2-.7.1l-.8 1c-.2.2-.4.2-.7.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.5-.7-.5h-.6Z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.2 3-7.4Z" fill="#4285F4" />
      <path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 .9-3.4.9-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z" fill="#34A853" />
      <path d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9l3.3-2.6Z" fill="#FBBC05" />
      <path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.8-2.8A9.5 9.5 0 0 0 12 2a10 10 0 0 0-8.9 5.5l3.3 2.6C7.2 7.8 9.4 6 12 6Z" fill="#EA4335" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22s7-5.9 7-12a7 7 0 1 0-14 0c0 6.1 7 12 7 12Z" fill="#25a55f" />
      <circle cx="12" cy="10" r="2.7" fill="#fff" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 8.4V6.7c0-.8.5-1 1.1-1H17V2.4A25 25 0 0 0 14.2 2c-2.8 0-4.7 1.7-4.7 4.8v1.6H6.4V12h3.1v10H14V12h3.1l.5-3.6H14Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm8.8 2.6a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7.2A4.8 4.8 0 1 1 12 16.8 4.8 4.8 0 0 1 12 7.2Zm0 2A2.8 2.8 0 1 0 12 14.8 2.8 2.8 0 0 0 12 9.2Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21.6 7.2s-.2-1.5-.8-2.1c-.8-.8-1.7-.8-2.1-.9C15.8 4 12 4 12 4s-3.8 0-6.7.2c-.4.1-1.3.1-2.1.9-.6.6-.8 2.1-.8 2.1S2.2 9 2.2 10.8v1.7c0 1.8.2 3.6.2 3.6s.2 1.5.8 2.1c.8.8 1.9.8 2.4.9 1.7.2 6.4.2 6.4.2s3.8 0 6.7-.2c.4-.1 1.3-.1 2.1-.9.6-.6.8-2.1.8-2.1s.2-1.8.2-3.6v-1.7c0-1.8-.2-3.6-.2-3.6ZM10.1 14.5v-6l5.7 3-5.7 3Z" />
    </svg>
  );
}

function Hero({ eyebrow, title, text, image, slides, actions, landing = false }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const hasSlides = Array.isArray(slides) && slides.length > 0;

  useEffect(() => {
    if (!hasSlides) return undefined;
    const timer = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [hasSlides, slides]);

  function showSlide(index) {
    if (!hasSlides) return;
    setCurrentSlide((index + slides.length) % slides.length);
  }

  return (
    <section
      className={`hero ${hasSlides ? "hero-slider" : ""} ${landing ? "landing-hero" : ""}`}
      style={!hasSlides ? { backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.66), rgba(0,0,0,.25)), url(${asset(image)})` } : undefined}
    >
      {hasSlides && (
        <div className="hero-slides" aria-hidden="true">
          {slides.map((slide, index) => (
            <img
              key={slide}
              src={asset(slide)}
              alt=""
              className={index === currentSlide ? "active" : ""}
            />
          ))}
        </div>
      )}
      {hasSlides && landing && (
        <>
          <button className="hero-arrow hero-arrow-prev" type="button" aria-label="Previous slide" onClick={() => showSlide(currentSlide - 1)}>
            <span aria-hidden="true">&#8249;</span>
          </button>
          <button className="hero-arrow hero-arrow-next" type="button" aria-label="Next slide" onClick={() => showSlide(currentSlide + 1)}>
            <span aria-hidden="true">&#8250;</span>
          </button>
          <div className="hero-dots" aria-label="Hero slides">
            {slides.map((slide, index) => (
              <button
                key={slide}
                type="button"
                className={index === currentSlide ? "active" : ""}
                aria-label={`Show slide ${index + 1}`}
                onClick={() => showSlide(index)}
              />
            ))}
          </div>
        </>
      )}
      <div className="hero-inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
        {actions && <div className="actions">{actions}</div>}
      </div>
    </section>
  );
}

function Home({ go }) {
  return (
    <>
      <Hero
        eyebrow="Treasure Your Holidays"
        title={
          <>
            Treasure Your Holidays
            <span>With Nature</span>
          </>
        }
        text="Escape to one of South Bangalore's premier stays, surrounded by nature, with poolside rooms, exquisite dining, and memorable gatherings."
        slides={heroSlides}
        landing
        actions={
          <>
            <a href={bookingUrl} target="_blank" rel="noreferrer" className="button">Book Now</a>
            <a href="/gallery" onClick={(event) => go(event, "/gallery")} className="button ghost">View Gallery</a>
          </>
        }
      />
      <Intro />
      <RoomPreview go={go} />
      <BlogsAndVideos />
      <WeddingBand go={go} />
      <DiningBand go={go} />
      <Testimonials />
    </>
  );
}

function Intro() {
  return (
    <section className="section about-home">
      <div className="about-photo">
        <img
          src={asset("2026/about-section-drive-image.jpg")}
          alt="Gandhada Goodu Resort outdoor view"
        />
      </div>
      <div>
        <p className="eyebrow">About Gandhada Goodu</p>
        <h2>Luxury in hospitality, nature, and shared moments</h2>
        <p>
          At Gandhada Goodu Resort, we believe true luxury lies in genuine hospitality,
          memorable experiences, and the joy of being close to nature. Our dedicated team is
          committed to making every guest feel at home from the moment they arrive until it's
          time to say goodbye. Choose from our elegant Pool View Villas, where you can wake up
          to beautiful views and tranquil surroundings, or our spacious Dormitories, ideal for
          larger groups, school trips, reunions, and team outings.
        </p>
      </div>
    </section>
  );
}

function RoomPreview({ go }) {
  return (
    <section className="section">
      <SectionTitle eyebrow="Accommodation" title="Pool-view villas, garden-front rooms, and dormitories" />
      <div className="room-grid">
        {rooms.map((room) => (
          <RoomCard key={room.name} room={room} compact go={go} />
        ))}
      </div>
      <div className="center">
        <a className="button" href="/accommodation" onClick={(event) => go(event, "/accommodation")}>View Rooms</a>
      </div>
    </section>
  );
}

function Accommodation({ go }) {
  return (
    <>
      <Hero
        eyebrow="Accommodation"
        title="Rooms for families, friends, and couples"
        text="Choose from pool-view rooms, two-sharing garden-front stays, and eight-sharing dormitories, all with air conditioning."
        image="2024/08/DSC01606-1024x684-1.jpg"
      />
      <section className="section">
        <div className="room-list">
          {rooms.map((room) => (
            <RoomCard key={room.name} room={room} go={go} />
          ))}
        </div>
      </section>
    </>
  );
}

function AmenityIcon({ type }) {
  const paths = {
    cool: "M12 3v18M5.6 6.6l12.8 10.8M18.4 6.6 5.6 17.4M4 12h16",
    tv: "M4 7h16v10H4zM9 21h6M12 17v4",
    wifi: "M5 10.5a10 10 0 0 1 14 0M8 13.8a5.8 5.8 0 0 1 8 0M11 17.1a1.4 1.4 0 0 1 2 0",
    pool: "M4 16c1.2 0 1.8.8 3 .8s1.8-.8 3-.8 1.8.8 3 .8 1.8-.8 3-.8 1.8.8 3 .8M4 20c1.2 0 1.8.8 3 .8s1.8-.8 3-.8 1.8.8 3 .8 1.8-.8 3-.8 1.8.8 3 .8M7 12V8a3 3 0 0 1 6 0v4M7 10h6",
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[type]} />
    </svg>
  );
}

function RoomCard({ room, compact = false, go }) {
  const galleryId = room.gallerySlug || room.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const galleryHref = `/gallery#${galleryId}`;
  return (
    <article className={`room-card ${compact ? "compact" : ""}`}>
      <img src={asset(room.image)} alt={`${room.name} room`} />
      <div>
        <p className="eyebrow">{room.name}</p>
        <h3>{room.title}</h3>
        <p>{room.description}</p>
        <ul className="amenities">
          {amenities.map(([item, icon]) => (
            <li key={item}>
              <AmenityIcon type={icon} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="room-actions">
          <a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">Book Now</a>
          <a
            className="text-link"
            href={galleryHref}
            onClick={go ? (event) => go(event, galleryHref) : undefined}
          >
            Photos
          </a>
        </div>
      </div>
    </article>
  );
}

function DiningBand({ go }) {
  return (
    <section className="section feature-band">
      <img src={asset("2024/08/IMG_4496-scaled.jpg")} alt="Dining at Gandhada Goodu Resort" />
      <div>
        <p className="eyebrow">Dining</p>
        <h2>Buffet Dining</h2>
        <p>
          The buffet includes vegetarian and non-vegetarian dishes across North Indian, South Indian,
          and Chinese cuisine.
        </p>
        <a className="button" href="/dining" onClick={(event) => go(event, "/dining")}>Explore Dining</a>
      </div>
    </section>
  );
}

function Dining() {
  return (
    <>
      <Hero
        eyebrow="Dining"
        title="Experience luxury and warm hospitality"
        text="Enjoy an unlimited buffet with vegetarian and non-vegetarian selections across North Indian, South Indian, and Chinese cuisine."
        image="2024/08/IMG_4496-scaled.jpg"
      />
      <section className="section menu-section">
        <div>
          <p className="eyebrow">Food and Beverages</p>
          <h2>Menus from the WordPress export</h2>
          <p>Both original menu PDFs were preserved and can be opened directly from this static site.</p>
          <div className="actions">
            <a className="button" href={asset("2026/ala cart menu .pdf")} target="_blank" rel="noreferrer">Ala Carte Menu</a>
            <a className="button ghost dark" href={asset("2025/04/Buffet_Food_Menu.pdf")} target="_blank" rel="noreferrer">Buffet Menu</a>
            <a className="button ghost dark" href={asset("2026/Drink_Menu.pdf")} target="_blank" rel="noreferrer">Drink Menu</a>
          </div>
        </div>
        <div className="food-grid">
          {["2024/08/IMG_4496.jpg", "2024/08/IMG_4497.jpg", "2024/08/IMG_4498.jpg"].map((image) => (
            <img key={image} src={asset(image)} alt="Dining spread" />
          ))}
        </div>
      </section>
    </>
  );
}

function WeddingBand({ go }) {
  return (
    <section className="section split warm">
      <div>
        <p className="eyebrow">Celebrations / Functions</p>
        <h2>Celebrate with room for everyone</h2>
        <p>
          From intimate gatherings to grand ceremonies, the resort offers open spaces, warm service,
          and a nature-backed setting for memorable events.
        </p>
        <a className="button" href="/wedding-events" onClick={(event) => go(event, "/wedding-events")}>Plan a Function</a>
      </div>
      <img className="wide-image" src={asset("2026/celebration-function-main.png")} alt="Celebration event setup" />
    </section>
  );
}

function Weddings() {
  function sendEventToWhatsApp(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      "Celebration Enquiry",
      `Name: ${formData.get("Name")}`,
      `Email: ${formData.get("Email")}`,
      `Phone Number: ${formData.get("Phone Number")}`,
      `Event Type: ${formData.get("Event Type")}`,
      `Preferred Date: ${formData.get("Preferred Date")}`,
      `Number of Guests: ${formData.get("Number of Guests")}`,
      `Venue Preference: ${formData.get("Venue Preference")}`,
      `Special Requirements: ${formData.get("Special Requirements") || "None"}`,
    ].join("\n");

    window.open(`https://wa.me/${eventWhatsAppNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <Hero
        eyebrow="Celebrations / Functions"
        title="Make your celebration memorable"
        text="Whether it is a grand function or an intimate gathering, Gandhada Goodu Resort can host a beautiful and memorable event for you and your guests."
        image="2024/08/wedding-slider0.jpg"
      />
      <section className="section">
        <SectionTitle eyebrow="Celebration Gallery" title="Spaces for ceremonies, dining, and gatherings" />
        <div className="masonry">
          {["2024/08/wedding-slider1.jpg", "2024/08/BLR-img.jpg", "2024/08/Hv.00_00_36.jpg", "2024/08/OD-15.jpg", "2024/08/OD-19.jpg", "2024/08/OD-8.jpg"].map((image) => (
            <img key={image} src={asset(image)} alt="Celebration and function at resort" />
          ))}
        </div>
      </section>
      <section className="section event-form-section">
        <SectionTitle eyebrow="Event Enquiry" title="Plan your celebration" />
        <form
          className="contact-form event-form"
          onSubmit={sendEventToWhatsApp}
        >
          <label>Name<input required name="Name" /></label>
          <label>Email<input required type="email" name="Email" /></label>
          <label>Phone Number<input required type="tel" name="Phone Number" /></label>
          <label>Event Type<input required name="Event Type" /></label>
          <label>Preferred Date<input required type="date" name="Preferred Date" /></label>
          <label>Number of Guests<input required type="number" min="1" name="Number of Guests" /></label>
          <label>
            Venue Preference
            <select required name="Venue Preference" defaultValue="">
              <option value="" disabled>Select venue</option>
              <option>Outdoor</option>
              <option>Indoor</option>
            </select>
          </label>
          <label className="full-field">Special Requirements<textarea name="Special Requirements" rows="5" /></label>
          <button className="button" type="submit">Submit</button>
        </form>
      </section>
    </>
  );
}

function About() {
  return (
    <>
      <Hero
        eyebrow="About Us"
        title="A South Bangalore resort shaped by nature"
        text="Gandhada Goodu Resort is designed for holidays, family stays, group gatherings, food experiences, and celebrations."
        image="2024/09/IMG_4752-scaled.jpeg"
      />
      <section className="section split">
        <div>
          <p className="eyebrow">The Resort</p>
          <h2>Comfort, greenery, and simple hospitality</h2>
          <p>
            Gandhada Goodu Resort brings together genuine hospitality, pool-view villas, garden-front
            rooms, dormitories, buffet dining, and celebration spaces for families and groups.
          </p>
          <div className="stats">
            <span><strong>6</strong> Room types</span>
            <span><strong>3</strong> Menu sources</span>
            <span><strong>50+</strong> Gallery images</span>
          </div>
        </div>
        <img className="wide-image" src={asset("2024/09/IMG_4501-1.jpg")} alt="Resort exterior" />
      </section>
    </>
  );
}

function Gallery() {
  function renderGalleryItem(item, title) {
    if (typeof item === "object" && item.type === "video") {
      return (
        <video
          key={item.src}
          src={asset(item.src)}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          aria-label={item.title}
        />
      );
    }

    return <img key={item} src={asset(item)} alt={`${title} gallery`} />;
  }

  return (
    <>
      <Hero
        eyebrow="Gallery"
        title="Photos from the resort"
        text="Room, Dining & Event's."
        image="optimized/hero-2.jpg"
      />
      {galleryGroups.map(([title, images]) => (
        <section className="section gallery-section" key={title} id={title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}>
          <SectionTitle eyebrow="Gallery" title={title} />
          <div className="masonry">
            {images.map((item) => renderGalleryItem(item, title))}
          </div>
        </section>
      ))}
    </>
  );
}

function Contact() {
  function sendContactToWhatsApp(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      "Contact Enquiry",
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Message: ${formData.get("message")}`,
    ].join("\n");

    window.open(`https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Get in touch"
        text="For bookings, room questions, dining, or event enquiries, contact Gandhada Goodu Resort directly."
        image="2024/07/DSC01640-scaled-1.jpg"
      />
      <section className="section contact-grid">
        <div className="contact-panel">
          <h2>Contact Details</h2>
          <p>{address}</p>
          <p><a href={`tel:${callNumber}`}>+91 9845369644</a></p>
          <p><a href={`https://wa.me/${whatsAppNumber}`} target="_blank" rel="noreferrer">WhatsApp +91 77605 95700</a></p>
          <p><a href={`mailto:${emailAddress}`}>{emailAddress}</a></p>
        </div>
        <form className="contact-form" onSubmit={sendContactToWhatsApp}>
          <label>Name<input required name="name" /></label>
          <label>Email<input required type="email" name="email" /></label>
          <label>Message<textarea required name="message" rows="5" /></label>
          <button className="button" type="submit">Send</button>
        </form>
      </section>
    </>
  );
}

function VolumeIcon({ muted }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9H4Z" />
      {muted ? (
        <>
          <path d="M18 9l4 6" />
          <path d="M22 9l-4 6" />
        </>
      ) : (
        <>
          <path d="M16 8a5 5 0 0 1 0 8" />
          <path d="M18.5 5.5a8.5 8.5 0 0 1 0 13" />
        </>
      )}
    </svg>
  );
}

function MediaCarousel({ items, ariaLabel, audioToggle = false, showDots = true }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [unmutedIndex, setUnmutedIndex] = useState(null);
  const carouselRef = useRef(null);
  const videoRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.45 }
    );

    videoRefs.current.filter(Boolean).forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      video.muted = !(audioToggle && unmutedIndex === index);
    });
  }, [audioToggle, unmutedIndex]);

  function updateActiveFromScroll() {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const carouselCenter = carousel.getBoundingClientRect().left + carousel.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(carousel.children).forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const itemCenter = rect.left + rect.width / 2;
      const distance = Math.abs(carouselCenter - itemCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }

  function scrollToItem(index) {
    const carousel = carouselRef.current;
    const item = carousel?.children[index];
    if (!item) return;
    item.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    setActiveIndex(index);
  }

  return (
    <>
      <div
        className="media-carousel"
        ref={carouselRef}
        onScroll={updateActiveFromScroll}
        aria-label={ariaLabel}
      >
        {items.map((item, index) => (
          <article
            className={`media-card ${index === activeIndex ? "active" : ""}`}
            key={item.src}
            onClick={() => scrollToItem(index)}
          >
            {item.type === "video" ? (
              <video
                ref={(element) => {
                  videoRefs.current[index] = element;
                }}
                src={asset(item.src)}
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                aria-label={item.title}
              />
            ) : (
              <img src={asset(item.src)} alt={item.title} loading="lazy" />
            )}
            {audioToggle && item.type === "video" && (
              <button
                className="volume-toggle"
                type="button"
                aria-label={unmutedIndex === index ? `Mute ${item.title}` : `Unmute ${item.title}`}
                onClick={(event) => {
                  event.stopPropagation();
                  setUnmutedIndex((currentIndex) => currentIndex === index ? null : index);
                }}
              >
                <VolumeIcon muted={unmutedIndex !== index} />
              </button>
            )}
          </article>
        ))}
      </div>
      {showDots && (
        <div className="carousel-dots" aria-label="Choose media">
          {items.map((item, index) => (
            <button
              key={item.src}
              className={index === activeIndex ? "active" : ""}
              type="button"
              aria-label={`Show item ${index + 1}`}
              onClick={() => scrollToItem(index)}
            />
          ))}
        </div>
      )}
    </>
  );
}

function BlogsAndVideos() {
  return (
    <section className="section videos-section">
      <SectionTitle eyebrow="Blogs and Videos" title="Stories from Gandhada Goodu" />
      <MediaCarousel items={blogMedia} ariaLabel="Blogs and videos carousel" />
    </section>
  );
}

function Testimonials() {
  const [start, setStart] = useState(0);
  const visibleReviews = [reviews[start], reviews[(start + 1) % reviews.length]];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStart((index) => (index + 2) % reviews.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  function moveReviews(direction) {
    setStart((index) => (index + direction + reviews.length) % reviews.length);
  }

  return (
    <section className="testimonials">
      <div className="testimonial-shell">
        <p className="testimonial-label">Testimonials</p>
        <h2>What Customers Say</h2>
        <MediaCarousel items={customerVideos} ariaLabel="Customer videos carousel" audioToggle showDots={false} />
        <div className="testimonial-slider">
          <button className="testimonial-arrow testimonial-prev" type="button" aria-label="Previous reviews" onClick={() => moveReviews(-2)}>
            <span aria-hidden="true">&#8249;</span>
          </button>
          <div className="testimonial-cards">
            {visibleReviews.map((review) => (
              <article className="testimonial-card" key={`${review.name}-${review.meta}`}>
                <h3>{review.name}</h3>
                <p className="review-meta">{review.meta} - {review.rating}</p>
                <p>{review.text}</p>
                <div className="stars" aria-label={`${review.rating} rating`}>5 stars</div>
              </article>
            ))}
          </div>
          <button className="testimonial-arrow testimonial-next" type="button" aria-label="Next reviews" onClick={() => moveReviews(2)}>
            <span aria-hidden="true">&#8250;</span>
          </button>
        </div>
        <a className="text-link reviews-link" href={googleReviewsUrl} target="_blank" rel="noreferrer">View Google Reviews</a>
      </div>
      <div className="social-proof">
        <a className="proof-circle" href={googleReviewsUrl} target="_blank" rel="noreferrer">
          <span className="proof-icon google-icon"><GoogleIcon /></span>
          <strong>4.9</strong>
          <small>Google Rating</small>
        </a>
        <a className="proof-circle" href={mapUrl} target="_blank" rel="noreferrer">
          <span className="proof-icon maps-icon"><MapPinIcon /></span>
          <strong>Get Direction</strong>
          <small>Google Maps</small>
        </a>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="section-title">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

function Footer({ go }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <a href="/" className="footer-logo" onClick={(event) => go(event, "/")}>
            <img src={asset("2026/Logo.PNG")} alt="" />
            <span>
              <strong>Gandhada Goodu</strong>
              <small>Resort</small>
            </span>
          </a>
          <p>
            Gandhada Goodu Resort in Kanakapura is a nature-backed getaway with comfortable rooms,
            buffet dining, poolside stays, and celebration spaces for families and groups.
          </p>
          <div className="footer-socials">
            <a className="facebook" href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            <a className="instagram" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a className="youtube" href={youtubeUrl} target="_blank" rel="noreferrer" aria-label="YouTube"><YouTubeIcon /></a>
          </div>
        </div>
        <div className="footer-links">
          <h2>Quick Links</h2>
          <nav>
            {nav.map(([label, href]) => (
              <a key={href} href={href} onClick={(event) => go(event, href)}>{label}</a>
            ))}
          </nav>
        </div>
        <div className="footer-contact">
          <h2>Contact Info</h2>
          <p><span>Address</span>{address}</p>
          <p><span>Call</span><a href={`tel:${callNumber}`}>+91 9845369644</a></p>
          <p><span>WhatsApp</span><a href={`https://wa.me/${whatsAppNumber}`} target="_blank" rel="noreferrer">+91 77605 95700</a></p>
          <p><span>Email</span><a href={`mailto:${emailAddress}`}>{emailAddress}</a></p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Copyright 2026 {siteName}. All Rights Reserved</p>
        <a href="/contact" onClick={(event) => go(event, "/contact")}>Terms & Conditions</a>
      </div>
    </footer>
  );
}

createRoot(document.getElementById("root")).render(<App />);
