import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const asset = (path) => `/assets/${path}`;
const siteName = "Gandhada Goodu Resort";
const callNumber = "+919845369644";
const whatsAppNumber = "917760595700";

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
  "2024/09/IMG_4494-1.png",
  "2024/09/IMG_4492-1.png",
];

const rooms = [
  {
    name: "Godavari",
    title: "Four Sharing Pool View",
    description:
      "Front portico, two king-sized beds, one attached washroom, and space for a minimum of four adults.",
    image: "2024/10/Copy-of-IMG_9368-scaled-1.jpg",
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
      "Two pool-front balconies, two king-sized beds, one attached washroom, and a calm quad-room layout.",
    image: "2024/08/b20f8a6f-c109-4b36-9dee-3320abebbb70-scaled-1.jpg",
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
    image: "2024/10/IMG_9428-scaled-1.jpg",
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
    description:
      "Four king sized beds with a front portico and one attached washroom for larger groups.",
    image: "2024/10/IMG_9274-2-scaled-1.jpg",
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
    description:
      "Four king sized beds with a front portico and one attached washroom for larger groups.",
    image: "2024/10/Copy-of-Copy-of-IMG_9274-2-1-scaled-1.jpg",
    gallery: [
      "2024/10/Copy-of-Copy-of-IMG_9274-2-1-scaled-1.jpg",
      "2024/10/Copy-of-IMG_9271-scaled-1.jpg",
      "2024/10/IMG_9285-scaled-1.jpg",
      "2024/10/IMG_9286-scaled-1.jpg",
    ],
  },
  {
    name: "Garden Front",
    title: "Two Sharing Garden Front View",
    description:
      "A comfortable two-sharing room with garden-front views and air-conditioned comfort.",
    image: "2025/04/DSC_0396-scaled.jpg",
    gallery: ["2025/04/DSC_0396-scaled.jpg", "2025/04/IMG_6945.jpg", "2025/04/IMG_9358.jpg"],
  },
];

const amenities = ["Air Conditioning", "Flat Screen TV", "Tea and coffee amenities", "Complimentary Wifi", "Pool Access"];

const galleryGroups = [
  ["Godavari", rooms[0].gallery.concat(["2024/10/IMG_9015-scaled-1.jpg", "2024/10/IMG_9012-scaled-1.jpg"])],
  ["Kaveri", rooms[1].gallery.concat(["2024/10/IMG_9371-scaled-1.jpg", "2024/10/IMG_9364-scaled-1.jpg"])],
  ["Narmada", rooms[2].gallery.concat(["2024/10/IMG_9418-scaled-1.jpg", "2024/10/IMG_9417-scaled-1.jpg"])],
  ["Ganga", rooms[3].gallery.concat(["2024/10/IMG_9284-scaled-1.jpg", "2024/10/46534af6-9256-4ec8-9a5c-3c077e1610a1-scaled-1.jpg"])],
  ["Tunga", rooms[4].gallery.concat(["2024/10/92b84292-fbeb-4c3c-bc61-eb428deb90b8-scaled-1.jpg", "2024/10/3b0deb1b-c0db-4495-9d3a-7559281c20dc-scaled-1.jpg"])],
  ["Garden Front", rooms[5].gallery],
  ["Food and Celebrations", ["2024/08/IMG_4496.jpg", "2024/08/IMG_4497.jpg", "2024/08/OD-15.jpg", "2024/08/wedding-slider0.jpg", "2024/08/wedding-slider1.jpg", "2024/08/BLR-img.jpg"]],
];

const googleReviewsUrl =
  "https://www.google.com/travel/search?q=gandhada%20goodu%20retreat&ap=ugEHcmV2aWV3cw";
const mapUrl = "https://www.google.com/maps/search/?api=1&query=Gandhada+Goodu+Resort+Kanakapura";
const emailAddress = "booking@gandhadagooduretreat.com";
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
  if (!path || path === "/home") return "/";
  return path.replace(/\/$/, "") || "/";
}

function Header({ path, go }) {
  return (
    <header className="site-header">
      <a href="/" className="brand" onClick={(event) => go(event, "/")}>
        <img src={asset("2024/07/cropped-cropped-logo-58x58-1.jpg")} alt="" />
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
      <a className="header-cta" href={`tel:${callNumber}`}>Call Now</a>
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
            <a href="/contact" onClick={(event) => go(event, "/contact")} className="button">Contact Us</a>
            <a href="/gallery" onClick={(event) => go(event, "/gallery")} className="button ghost">View Gallery</a>
          </>
        }
      />
      <Intro />
      <VideoBlock />
      <RoomPreview go={go} />
      <DiningBand go={go} />
      <WeddingBand go={go} />
      <BlogsAndVideos />
      <Testimonials />
    </>
  );
}

function Intro() {
  return (
    <section className="section about-home">
      <div className="about-photo">
        <img
          src={asset("2024/08/OD-15.jpg")}
          alt="Family playing tug of war at Gandhada Goodu Resort"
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

function VideoBlock() {
  return (
    <section className="video-block">
      <iframe
        title="Gandhada Goodu Resort video"
        src="https://www.youtube.com/embed/dsT_8Y-3Ww0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </section>
  );
}

function RoomPreview({ go }) {
  return (
    <section className="section">
      <SectionTitle eyebrow="Accommodation" title="Pool-view villas, garden-front rooms, and dormitories" />
      <div className="room-grid">
        {rooms.slice(0, 3).map((room) => (
          <RoomCard key={room.name} room={room} compact />
        ))}
      </div>
      <div className="center">
        <a className="button" href="/accommodation" onClick={(event) => go(event, "/accommodation")}>View Rooms</a>
      </div>
    </section>
  );
}

function Accommodation() {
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
            <RoomCard key={room.name} room={room} />
          ))}
        </div>
      </section>
    </>
  );
}

function RoomCard({ room, compact = false }) {
  const galleryId = room.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return (
    <article className={`room-card ${compact ? "compact" : ""}`}>
      <img src={asset(room.image)} alt={`${room.name} room`} />
      <div>
        <p className="eyebrow">{room.name}</p>
        <h3>{room.title}</h3>
        <p>{room.description}</p>
        <ul className="amenities">
          {amenities.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="room-actions">
          <a className="text-link" href={`tel:${callNumber}`}>Book Now</a>
          <a className="text-link" href={`/gallery#${galleryId}`}>Photos</a>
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
        <h2>Buffet dining for retreat days</h2>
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
            <a className="button" href={asset("2024/08/MENU-GANDHADA_GOODU_RETREAT.pdf")} target="_blank" rel="noreferrer">Download Menu</a>
            <a className="button ghost dark" href={asset("2025/04/Buffet_Food_Menu.pdf")} target="_blank" rel="noreferrer">Buffet Menu</a>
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
          From intimate gatherings to grand ceremonies, the retreat offers open spaces, warm service,
          and a nature-backed setting for memorable events.
        </p>
        <a className="button" href="/wedding-events" onClick={(event) => go(event, "/wedding-events")}>Plan a Function</a>
      </div>
      <img className="wide-image" src={asset("2024/08/wedding-slider0.jpg")} alt="Celebration event setup" />
    </section>
  );
}

function Weddings() {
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
    </>
  );
}

function About() {
  return (
    <>
      <Hero
        eyebrow="About Us"
        title="A South Bangalore retreat shaped by nature"
        text="Gandhada Goodu Resort is designed for holidays, family stays, group gatherings, food experiences, and celebrations."
        image="2024/09/IMG_4752-scaled.jpeg"
      />
      <section className="section split">
        <div>
          <p className="eyebrow">The Retreat</p>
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
        <img className="wide-image" src={asset("2024/09/IMG_4501-1.jpg")} alt="Retreat exterior" />
      </section>
    </>
  );
}

function Gallery() {
  return (
    <>
      <Hero
        eyebrow="Gallery"
        title="Photos from the retreat"
        text="Room galleries, dining photos, and event spaces preserved from the original WordPress upload library."
        image="2024/09/IMG_4492-1.png"
      />
      {galleryGroups.map(([title, images]) => (
        <section className="section gallery-section" key={title} id={title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}>
          <SectionTitle eyebrow="Gallery" title={title} />
          <div className="masonry">
            {images.map((image) => <img key={image} src={asset(image)} alt={`${title} gallery`} />)}
          </div>
        </section>
      ))}
    </>
  );
}

function Contact() {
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
        <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
          <label>Name<input required name="name" /></label>
          <label>Email<input required type="email" name="email" /></label>
          <label>Message<textarea required name="message" rows="5" /></label>
          <button className="button" type="submit">Send</button>
        </form>
      </section>
    </>
  );
}

function BlogsAndVideos() {
  const videos = [
    ["Resort Video 1", "https://www.youtube.com/embed/dsT_8Y-3Ww0"],
    ["Resort Video 2", "https://www.youtube.com/embed/A1-Skny3xVI"],
  ];

  return (
    <section className="section videos-section">
      <SectionTitle eyebrow="Blogs and Videos" title="Stories from Gandhada Goodu" />
      <div className="video-grid">
        {videos.map(([title, url]) => (
          <iframe
            key={url}
            title={title}
            src={url}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ))}
      </div>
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
          <span className="proof-icon google-icon">G</span>
          <strong>4.7</strong>
          <small>Google Rating</small>
        </a>
        <a className="proof-circle" href="https://www.facebook.com/" target="_blank" rel="noreferrer">
          <span className="proof-icon facebook-icon">f</span>
          <strong>3K+</strong>
          <small>Facebook Likes</small>
        </a>
        <a className="proof-circle" href="https://www.instagram.com/" target="_blank" rel="noreferrer">
          <span className="proof-icon instagram-icon">IG</span>
          <strong>5K+</strong>
          <small>Insta Followers</small>
        </a>
        <a className="proof-circle" href={mapUrl} target="_blank" rel="noreferrer">
          <span className="proof-icon maps-icon">M</span>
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
            <img src={asset("2024/07/cropped-cropped-logo-58x58-1.jpg")} alt="" />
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
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">YT</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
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
