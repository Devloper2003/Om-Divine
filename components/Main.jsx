"use client";

import { useEffect, useState } from "react";

/* ---------------------------------- constants ---------------------------------- */

const PHONE_DISPLAY = "+91 81910 10541";
const PHONE_TEL = "tel:+918191010541";
const WA_NUMBER = "918191010541";
const EMAIL = "omdivinehotel@gmail.com";
const INSTAGRAM = "https://www.instagram.com/omdivinehotel";
const GOOGLE_PROFILE = "https://share.google/HucAUTZN6pHc22iRb";
const MAPS_DIR =
  "https://www.google.com/maps/dir/?api=1&destination=Hotel+Om+Divine+Gopalgarh+Road+Vrindavan";
const MAPS_EMBED =
  "https://www.google.com/maps?q=Hotel%20Om%20Divine%20Gopalgarh%20Road%20Vrindavan&output=embed";

function waLink(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

const WA_BOOK = waLink(
  "Namaste 🙏 I want to book a room at Hotel Om Divine, Vrindavan.\nCheck-in: ___\nCheck-out: ___\nGuests: ___\nRoom type: ___\nPlease share availability and best direct rate."
);

/* ---------------------------------- icons ---------------------------------- */

function Icon({ name, className = "w-5 h-5", strokeWidth = 1.8 }) {
  const P = {
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.66 2.62a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.46-1.23a2 2 0 0 1 2.11-.45c.84.32 1.72.54 2.62.66A2 2 0 0 1 22 16.92z" />
    ),
    whatsapp: (
      <path
        fill="currentColor"
        stroke="none"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.246-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"
      />
    ),
    mail: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </>
    ),
    instagram: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
    check: <path d="M20 6 9 17l-5-5" />,
    star: (
      <path
        fill="currentColor"
        stroke="none"
        d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      />
    ),
    bed: (
      <>
        <path d="M2 4v16" />
        <path d="M2 8h18a2 2 0 0 1 2 2v10" />
        <path d="M2 17h20" />
        <path d="M6 8v9" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    wifi: (
      <>
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M8.82 16a4.94 4.94 0 0 1 6.36 0" />
        <circle cx="12" cy="19.6" r="0.7" fill="currentColor" />
      </>
    ),
    snow: (
      <>
        <path d="M12 2v20" />
        <path d="m4.9 4.9 14.2 14.2" />
        <path d="m2 12h20" />
        <path d="m4.9 19.1 14.2-14.2" />
      </>
    ),
    tv: (
      <>
        <rect x="2" y="4" width="20" height="13" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </>
    ),
    kettle: (
      <>
        <path d="M17 9h1a3.5 3.5 0 1 1 0 7h-1" />
        <path d="M3 9h14v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <path d="M7 3v2M11 3v2" />
      </>
    ),
    bell: (
      <>
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </>
    ),
    parking: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M9.5 17V7h3.6a3 3 0 0 1 0 6H9.5" />
      </>
    ),
    tray: (
      <>
        <path d="M4 13a8 8 0 0 1 16 0" />
        <path d="M2 17h20" />
        <path d="M12 5v2" />
      </>
    ),
    sparkle: (
      <path d="M9.94 15.5 8.36 9.37a.5.5 0 0 1 .96-.48l1.58 6.13a2 2 0 0 0 1.44 1.44l6.13 1.58a.5.5 0 0 1 0 .96l-6.13 1.58a2 2 0 0 0-1.44 1.44L9.32 20a.5.5 0 0 1-.96 0l-1.58-6.14a2 2 0 0 0-1.44-1.44l-.05-.01z" />
    ),
    droplet: (
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
    arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    x: <path d="M18 6 6 18M6 6l12 12" />,
    tag: (
      <>
        <path d="M2.6 10.6 10.6 2.6a2 2 0 0 1 1.4-.6h7.4a2 2 0 0 1 2 2V11.4a2 2 0 0 1-.6 1.4l-8 8a2 2 0 0 1-2.8 0l-7.4-7.4a2 2 0 0 1 0-2.8Z" />
        <circle cx="16.5" cy="7.5" r="0.7" fill="currentColor" />
      </>
    ),
    bolt: <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />,
    handshake: (
      <>
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </>
    ),
  };

  const isWa = name === "whatsapp";
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={isWa ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={isWa ? 0 : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {P[name]}
    </svg>
  );
}

/* ---------------------------------- data ---------------------------------- */

const ROOMS = [
  {
    name: "Deluxe Double Room",
    hindi: "डीलक्स डबल रूम",
    price: "₹1,499",
    img: "/images/room-deluxe.jpg",
    alt: "Deluxe double room with air conditioning and LED TV at Hotel Om Divine Vrindavan",
    desc: "Comfortable double bed, air-conditioned room with LED TV, private bathroom and free Wi-Fi. Ideal for couples and small families.",
    tags: ["Double Bed", "AC", "Free Wi-Fi"],
  },
  {
    name: "Super Deluxe Room",
    hindi: "सुपर डीलक्स रूम",
    price: "₹1,799",
    img: "/images/room-superior.jpg",
    alt: "Spacious super deluxe room with balcony at Hotel Om Divine Vrindavan",
    desc: "Spacious and quiet room with premium bedding, electric kettle and select rooms with a balcony or city view. Our most loved room.",
    tags: ["Larger Space", "Electric Kettle", "Balcony (select rooms)"],
    popular: true,
  },
  {
    name: "Family / Triple Room",
    hindi: "फैमिली रूम",
    price: "₹2,199",
    img: "/images/room-family.jpg",
    alt: "Family triple room with double bed and single bed at Hotel Om Divine Vrindavan",
    desc: "One double bed plus one large single bed – comfortably sleeps 3 guests. Perfect for family yatra and group stays.",
    tags: ["Sleeps 3", "Family Friendly", "AC"],
  },
];

const AMENITIES = [
  { icon: "snow", label: "Air-Conditioned Rooms" },
  { icon: "wifi", label: "Free Wi-Fi, All Areas" },
  { icon: "tv", label: "LED TV in Every Room" },
  { icon: "kettle", label: "Electric Kettle" },
  { icon: "parking", label: "Free Private Parking" },
  { icon: "bell", label: "24×7 Front Desk" },
  { icon: "tray", label: "Room Service" },
  { icon: "sparkle", label: "Daily Housekeeping" },
  { icon: "users", label: "Family Rooms" },
  { icon: "droplet", label: "Clean Private Bathrooms" },
  { icon: "shield", label: "CCTV & 24×7 Security" },
  { icon: "clock", label: "Express Check-in / Check-out" },
];

const NEARBY = [
  { name: "Shree Radha Krishna Temple", dist: "710 m walk" },
  { name: "Priyakant Ju Temple (Lotus Temple)", dist: "730 m walk" },
  { name: "Shri Kaila Devi Temple", dist: "840 m walk" },
  { name: "Vrindavan Chandrodaya Mandir", dist: "1.1 km" },
  { name: "Prem Mandir", dist: "approx. 6 min drive" },
  { name: "Banke Bihari Temple", dist: "short drive / auto ride" },
  { name: "ISKCON Vrindavan", dist: "short drive" },
  { name: "Mathura Junction Railway Station", dist: "approx. 12 km" },
];

const GALLERY = [
  { src: "/images/hero-prem-mandir.jpg", alt: "Grand illuminated temple of Vrindavan at night" },
  { src: "/images/reception.jpg", alt: "Warm hotel reception at Hotel Om Divine Vrindavan" },
  { src: "/images/room-g1.jpg", alt: "Guest room with seating area and city view" },
  { src: "/images/prem-mandir-2.jpg", alt: "Temple reflection on water at night, Vrindavan" },
  { src: "/images/room-g2.jpg", alt: "Bright and clean guest room with workspace" },
  { src: "/images/temple-street.jpg", alt: "Historic temple architecture of Vrindavan" },
  { src: "/images/room-g3.jpg", alt: "Neat twin bed guest room" },
  { src: "/images/temple-arch.jpg", alt: "Carved temple gateway in Vrindavan" },
];

const FAQS = [
  {
    q: "What are the check-in and check-out times?",
    a: "Check-in starts from 12:00 PM and check-out is by 11:00 AM. Arriving early or leaving late? Call us on +91 81910 10541 — we will do our best to adjust timings based on room availability.",
  },
  {
    q: "Is parking available at the hotel?",
    a: "Yes. Free private parking is available on-site for our guests, so you can park your car or tempo traveller safely during your Vrindavan stay.",
  },
  {
    q: "Is food or room service available?",
    a: "Room service is available, and food delivery from nearby restaurants can be arranged to your room. Tea/coffee can be made in-room with the electric kettle. For special sattvik meal requests, call us in advance.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Flexible free-cancellation plans are available on direct bookings. Simply confirm your dates on call or WhatsApp and we will share the exact cancellation terms for your stay.",
  },
  {
    q: "Which documents are required at check-in?",
    a: "A valid government photo ID (Aadhaar, Driving Licence, Passport or Voter ID) is required for all adult guests at check-in, as per regulations.",
  },
  {
    q: "Is the hotel close to the main temples of Vrindavan?",
    a: "Yes — the hotel is on Gopalgarh Road near Priyakant Ju Temple (Lotus Temple), around 700 m from the nearest temples and a short drive from Prem Mandir, Banke Bihari Temple and ISKCON.",
  },
];

/* ---------------------------------- small ui ---------------------------------- */

function SectionTitle({ eyebrow, title, hindi, sub, center = true }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""} mb-12`}>
      <p className="section-eyebrow text-xs font-semibold text-marigold mb-3">{eyebrow}</p>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-stone-900">{title}</h2>
      {hindi ? <p className="mt-2 text-lg text-brand-deep/80 font-medium">{hindi}</p> : null}
      {sub ? <p className="mt-4 text-stone-600 leading-relaxed">{sub}</p> : null}
    </div>
  );
}

function OmMark({ light = false }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-11 h-11 rounded-full border-2 ${
        light
          ? "bg-white/10 border-marigold text-marigold"
          : "bg-brand text-white border-brand-deep/30"
      } font-bold text-xl leading-none`}
      aria-hidden="true"
    >
      ॐ
    </span>
  );
}

function WaButton({ href, children, className = "" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-wa hover:bg-wa-dark text-white font-semibold px-6 py-3 transition shadow-lg shadow-wa/25 ${className}`}
    >
      <Icon name="whatsapp" className="w-5 h-5" />
      {children}
    </a>
  );
}

function CallButton({ className = "", children }) {
  return (
    <a
      href={PHONE_TEL}
      className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-deep/20 bg-white hover:bg-brand-deep hover:text-white text-brand-deep font-semibold px-6 py-3 transition ${className}`}
    >
      <Icon name="phone" className="w-4.5 h-4.5" />
      {children}
    </a>
  );
}

/* ---------------------------------- header ---------------------------------- */

const NAV = [
  { href: "#rooms", label: "Rooms" },
  { href: "#amenities", label: "Amenities" },
  { href: "#location", label: "Location" },
  { href: "#gallery", label: "Gallery" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-cream/95 backdrop-blur shadow-md py-2"
          : "bg-gradient-to-b from-black/55 to-transparent py-3"
      }`}
    >
      {/* top info strip */}
      <div
        className={`hidden md:block text-center text-[13px] transition-all ${
          scrolled ? "max-h-0 opacity-0 overflow-hidden" : "max-h-10 opacity-100 pb-2"
        } ${scrolled ? "" : "text-white/90"}`}
      >
        <span className="inline-flex items-center gap-1.5 mr-5">
          <Icon name="phone" className="w-3.5 h-3.5" /> {PHONE_DISPLAY}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Icon name="mail" className="w-3.5 h-3.5" /> {EMAIL}
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3">
          <OmMark light={!scrolled} />
          <span className="leading-tight">
            <span
              className={`block font-display font-bold text-lg ${
                scrolled ? "text-brand-deep" : "text-white"
              }`}
            >
              Hotel Om Divine
            </span>
            <span
              className={`block text-[11px] tracking-widest uppercase ${
                scrolled ? "text-marigold" : "text-white/80"
              }`}
            >
              वृंदावन धाम • Vrindavan
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`text-sm font-medium transition hover:text-marigold ${
                scrolled ? "text-stone-700" : "text-white/90"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_TEL}
            className={`hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border transition ${
              scrolled
                ? "border-brand-deep/25 text-brand-deep hover:bg-brand-deep hover:text-white"
                : "border-white/40 text-white hover:bg-white hover:text-brand-deep"
            }`}
          >
            <Icon name="phone" className="w-4 h-4" />
            Call Now
          </a>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand hover:bg-brand-deep text-white text-sm font-semibold px-5 py-2.5 shadow-lg shadow-brand/30 transition"
          >
            Book Now
            <Icon name="arrow" className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`lg:hidden inline-flex p-2 rounded-full ${
              scrolled ? "text-stone-800" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            <Icon name={open ? "x" : "menu"} className="w-6 h-6" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden bg-cream shadow-xl border-t border-brand/10 px-6 py-4 flex flex-col gap-3">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="text-stone-700 font-medium py-1.5"
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ---------------------------------- hero ---------------------------------- */

function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center">
      <img
        src="/images/hero-prem-mandir.jpg"
        alt="Illuminated grand temple in Vrindavan at night, near Hotel Om Divine"
        className="absolute inset-0 w-full h-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/75" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-36 pb-44 w-full text-white">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/25 px-4 py-1.5 text-sm font-medium text-white/95 mb-6">
            <Icon name="pin" className="w-4 h-4 text-marigold" />
            Gopalgarh Road, Vrindavan — Near Priyakant Ju Temple
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight drop-shadow">
            Stay in the Heart of
            <span className="text-marigold"> Shri Vrindavan Dham</span>
          </h1>
          <p className="mt-3 text-xl md:text-2xl text-white/90 font-medium">
            श्री वृंदावन धाम में आपका स्वागत है
          </p>
          <p className="mt-5 text-white/85 text-base md:text-lg leading-relaxed max-w-2xl">
            Hotel Om Divine offers clean, comfortable AC rooms with free Wi-Fi and free parking —
            a short walk from Priyakant Ju Temple (Lotus Temple) and minutes from Prem Mandir and
            Banke Bihari Temple. A peaceful, family-friendly stay for pilgrims, couples and
            groups.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <WaButton href={WA_BOOK} className="text-base px-7 py-3.5">
              Book on WhatsApp
            </WaButton>
            <CallButton className="!bg-white/10 !border-white/40 !text-white hover:!bg-white hover:!text-brand-deep backdrop-blur text-base px-7 py-3.5">
              Call {PHONE_DISPLAY}
            </CallButton>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
            {[
              { t: "AC Rooms", star: false },
              { t: "Free Wi-Fi", star: false },
              { t: "Free Parking", star: false },
              { t: "24×7 Front Desk", star: false },
              { t: "Family Rooms", star: false },
              { t: "4.7★ on Google · 150+ Reviews", star: true },
            ].map((c) => (
              <span key={c.t} className="inline-flex items-center gap-1.5">
                <Icon
                  name={c.star ? "star" : "check"}
                  className={`w-4 h-4 ${c.star ? "text-marigold" : "text-marigold"}`}
                />
                {c.t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* stats strip */}
      <div className="absolute bottom-0 inset-x-0 z-10">
        <div className="max-w-6xl mx-auto px-4 pb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 rounded-2xl bg-white/95 backdrop-blur shadow-2xl p-4 md:p-5">
            {[
              { big: "11", small: "Well-Appointed Rooms" },
              { big: "730 m", small: "to Priyakant Ju Temple" },
              { big: "12 PM", small: "Check-in, 11 AM Check-out" },
              { big: "24×7", small: "Front Desk & Security" },
            ].map((s) => (
              <div key={s.small} className="text-center px-2">
                <div className="font-display text-2xl md:text-3xl font-bold text-brand">{s.big}</div>
                <div className="text-[12px] md:text-[13px] text-stone-600 mt-0.5">{s.small}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- book direct strip ---------------------------------- */

function DirectStrip() {
  const items = [
    {
      icon: "tag",
      title: "Best Direct Rate",
      text: "No OTA commission — you always get our lowest price when you book directly.",
    },
    {
      icon: "bolt",
      title: "Instant Confirmation",
      text: "Rooms confirmed within minutes on WhatsApp or a quick phone call.",
    },
    {
      icon: "handshake",
      title: "Flexible Cancellation",
      text: "Plans change, we understand. Ask for flexible free-cancellation terms.",
    },
  ];
  return (
    <section className="bg-brand-deep text-white mt-[-1px]">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        {items.map((it) => (
          <div key={it.title} className="flex items-start gap-4">
            <span className="shrink-0 inline-flex w-11 h-11 rounded-xl bg-white/10 border border-white/15 items-center justify-center text-marigold">
              <Icon name={it.icon} className="w-5.5 h-5.5" />
            </span>
            <div>
              <h3 className="font-semibold text-lg">{it.title}</h3>
              <p className="text-white/75 text-sm mt-1 leading-relaxed">{it.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------- about ---------------------------------- */

function About() {
  return (
    <section id="about" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <img
            src="/images/reception.jpg"
            alt="Hotel Om Divine reception and lobby in Vrindavan"
            className="rounded-3xl shadow-xl w-full h-[420px] object-cover"
            loading="lazy"
          />
          <img
            src="/images/temple-street.jpg"
            alt="Temple architecture near Hotel Om Divine, Vrindavan"
            className="hidden sm:block absolute -bottom-8 -right-6 w-44 h-36 object-cover rounded-2xl shadow-xl border-4 border-cream"
            loading="lazy"
          />
          <div className="absolute -top-5 -left-3 bg-marigold text-white rounded-2xl px-5 py-3 shadow-lg">
            <div className="font-display font-bold text-2xl leading-none">11</div>
            <div className="text-xs mt-1">Rooms &amp; Suites</div>
          </div>
        </div>

        <div>
          <SectionTitle
            center={false}
            eyebrow="About the Hotel"
            title="A Peaceful Home in the Sacred Dham"
          />
          <p className="text-stone-600 leading-relaxed mb-4 -mt-6">
            Hotel Om Divine is a clean, family-run hotel on Gopalgarh Road, Vrindavan — tucked on a
            quiet street yet just a short walk from Priyakant Ju Temple (Lotus Temple) and other
            sacred sites. After a full day of darshan, return to cool air-conditioned rooms, hot
            water, free Wi-Fi and a calm night&apos;s sleep.
          </p>
          <p className="text-stone-600 leading-relaxed mb-6">
            We are a small property with big care: soundproofed rooms, daily housekeeping, 24×7
            front desk and security, free private parking, and family rooms for your parents and
            children. Our team helps you plan temple visits, arrange transport and answer anything
            about Vrindavan — just like a local family would.
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 mb-8">
            {[
              "Quiet, soundproofed rooms",
              "Some rooms with balcony / city view",
              "In-room electric kettle & hot water",
              "Free private on-site parking",
              "Family & group friendly rooms",
              "Help with temple routes & transport",
            ].map((li) => (
              <li key={li} className="flex items-start gap-2.5 text-stone-700">
                <Icon name="check" className="w-5 h-5 text-brand mt-0.5 shrink-0" />
                <span className="text-sm leading-relaxed">{li}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <WaButton href={WA_BOOK}>Plan My Stay on WhatsApp</WaButton>
            <CallButton>Enquire by Call</CallButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- rooms ---------------------------------- */

function Rooms() {
  return (
    <section id="rooms" className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Rooms & Tariff"
          title="Clean, Comfortable Rooms for Every Yatri"
          hindi="हर यात्री के लिए स्वच्छ और आरामदाय कक्ष"
          sub="All rooms are air-conditioned with private bathrooms, LED TV and free Wi-Fi. Book direct for our best rate."
        />
        <div className="grid md:grid-cols-3 gap-7">
          {ROOMS.map((r) => (
            <article
              key={r.name}
              className="group relative rounded-3xl overflow-hidden bg-cream border border-stone-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={r.img}
                  alt={r.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                {r.popular && (
                  <span className="absolute top-4 left-4 rounded-full bg-marigold text-white text-xs font-semibold px-3 py-1.5 shadow">
                    Most Popular
                  </span>
                )}
                <span className="absolute bottom-4 right-4 rounded-xl bg-white/95 backdrop-blur px-4 py-2 shadow">
                  <span className="font-display text-xl font-bold text-brand">{r.price}</span>
                  <span className="text-xs text-stone-500"> /night*</span>
                </span>
              </div>
              <div className="p-6 flex flex-col grow">
                <h3 className="font-display text-xl font-bold text-stone-900">{r.name}</h3>
                <p className="text-sm text-brand-deep/70 mb-3">{r.hindi}</p>
                <p className="text-sm text-stone-600 leading-relaxed grow">{r.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {r.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-brand/10 text-brand-deep text-xs font-medium px-3 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  <WaButton
                    href={waLink(
                      `Namaste 🙏 I want to book the ${r.name} (${r.price}/night) at Hotel Om Divine, Vrindavan.\nCheck-in: ___\nCheck-out: ___\nGuests: ___\nPlease confirm availability.`
                    )}
                    className="w-full"
                  >
                    Book on WhatsApp
                  </WaButton>
                  <a
                    href={PHONE_TEL}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-deep/20 text-brand-deep font-semibold px-5 py-2.5 text-sm hover:bg-brand-deep hover:text-white transition"
                  >
                    <Icon name="phone" className="w-4 h-4" /> Check Availability by Call
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="text-center text-xs text-stone-500 mt-8 max-w-2xl mx-auto">
          *Indicative starting price per night, before taxes. Rates vary by season and festival
          dates — call or WhatsApp us for today&apos;s best direct rate. Direct bookings always
          beat OTA prices.
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------- amenities ---------------------------------- */

function Amenities() {
  return (
    <section id="amenities" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Facilities"
          title="Everything You Need for a Comfortable Stay"
          hindi="आपके आराम के लिए आवश्यक सभी सुविधाएँ"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {AMENITIES.map((a) => (
            <div
              key={a.label}
              className="flex items-center gap-3.5 rounded-2xl bg-white border border-stone-100 p-4 shadow-sm hover:shadow-md hover:border-marigold/40 transition"
            >
              <span className="shrink-0 inline-flex w-11 h-11 rounded-xl bg-brand/10 text-brand items-center justify-center">
                <Icon name={a.icon} className="w-5.5 h-5.5" />
              </span>
              <span className="text-sm font-medium text-stone-800 leading-snug">{a.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- nearby ---------------------------------- */

function Nearby() {
  return (
    <section id="location" className="py-20 md:py-24 bg-brand-deep text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "26px 26px",
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="section-eyebrow text-xs font-semibold text-marigold mb-3">Prime Location</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
            Minutes from Every Famous Mandir
          </h2>
          <p className="text-lg text-marigold/90 font-medium mb-6">
            प्रमुख मंदिरों से बहुत नज़दीक — पैदल ही दूरी पर
          </p>
          <p className="text-white/80 leading-relaxed mb-8">
            Stay on the peaceful Gopalgarh Road side and reach all the main darshan spots quickly
            — no long traffic queues of the main market.
          </p>
          <ul className="space-y-3.5">
            {NEARBY.map((n) => (
              <li key={n.name} className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                <span className="flex items-center gap-3 font-medium">
                  <Icon name="pin" className="w-4.5 h-4.5 text-marigold shrink-0" />
                  {n.name}
                </span>
                <span className="text-sm text-white/70 whitespace-nowrap">{n.dist}</span>
              </li>
            ))}
          </ul>
          <a
            href={MAPS_DIR}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-marigold hover:bg-brand text-white font-semibold px-6 py-3 transition"
          >
            <Icon name="pin" className="w-4.5 h-4.5" /> Get Directions on Google Maps
          </a>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/15 h-[430px]">
          <iframe
            title="Hotel Om Divine location on Google Maps"
            src={MAPS_EMBED}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- gallery ---------------------------------- */

function Gallery() {
  const [active, setActive] = useState(null);
  return (
    <section id="gallery" className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Gallery"
          title="A Glimpse of the Hotel & the Dham"
          hindi="होटल और वृंदावन धाम की झलक"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {GALLERY.map((g, i) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setActive(g)}
              className="group relative overflow-hidden rounded-2xl h-40 md:h-52"
            >
              <img
                src={g.src}
                alt={g.alt}
                loading={i < 4 ? "eager" : "lazy"}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <span className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition flex items-end justify-end p-3">
                <span className="opacity-0 group-hover:opacity-100 transition rounded-full bg-white/90 text-stone-800 text-xs font-medium px-3 py-1.5">
                  View
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
      {active && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
          role="dialog"
          aria-label="Image preview"
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-2"
            aria-label="Close preview"
          >
            <Icon name="x" className="w-7 h-7" />
          </button>
          <figure className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={active.src} alt={active.alt} className="rounded-2xl w-full max-h-[80vh] object-contain bg-black" />
            <figcaption className="text-center text-white/80 text-sm mt-3">{active.alt}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}

/* ---------------------------------- booking form ---------------------------------- */

function BookingForm() {
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    name: "",
    phone: "",
    checkin: "",
    checkout: "",
    guests: "2",
    room: "Any / Suggest me",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function validate() {
    const er = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    const digits = form.phone.replace(/\D/g, "").slice(-10);
    if (digits.length !== 10) er.phone = "Enter a valid 10-digit mobile number";
    if (!form.checkin) er.checkin = "Select check-in date";
    if (!form.checkout) er.checkout = "Select check-out date";
    if (form.checkin && form.checkout && form.checkout <= form.checkin)
      er.checkout = "Check-out must be after check-in";
    setErrors(er);
    return Object.keys(er).length === 0;
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");

    const digits = form.phone.replace(/\D/g, "").slice(-10);
    const msg = [
      "Namaste 🙏 *Booking Request – Hotel Om Divine, Vrindavan*",
      `Name: ${form.name.trim()}`,
      `Mobile: ${digits}`,
      `Check-in: ${form.checkin}`,
      `Check-out: ${form.checkout}`,
      `Guests: ${form.guests}`,
      `Room Type: ${form.room}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : "",
      "Please confirm availability and best direct rate. Dhanyavaad!",
    ]
      .filter(Boolean)
      .join("\n");

    // fire-and-forget record on our server (skipped in static Cloudflare build;
    // WhatsApp remains the primary booking channel)
    if (process.env.NEXT_PUBLIC_STATIC !== "1") {
      try {
        await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, phone: digits, receivedAt: new Date().toISOString() }),
        });
      } catch (err) {
        // WhatsApp is the primary channel; record keeping is best-effort
      }
    }

    window.open(waLink(msg), "_blank");
    setStatus("done");
  }

  const inputCls =
    "w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand/60 focus:border-brand";

  return (
    <section id="booking" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="rounded-[2rem] shadow-2xl overflow-hidden grid lg:grid-cols-5 bg-white border border-stone-100">
          {/* left info panel */}
          <div className="lg:col-span-2 bg-brand-deep text-white p-8 md:p-10 flex flex-col">
            <p className="section-eyebrow text-xs font-semibold text-marigold mb-3">Book Direct</p>
            <h2 className="font-display text-3xl font-bold leading-snug mb-3">
              Reserve Your Room in 2 Minutes
            </h2>
            <p className="text-white/75 text-sm leading-relaxed mb-8">
              Fill the form and your booking request opens directly in WhatsApp — our team
              confirms availability and your best direct rate within minutes. No advance payment
              needed for most dates.
            </p>
            <div className="space-y-4 text-sm">
              <a href={PHONE_TEL} className="flex items-center gap-3 group">
                <span className="inline-flex w-10 h-10 rounded-xl bg-white/10 items-center justify-center group-hover:bg-marigold transition">
                  <Icon name="phone" className="w-4.5 h-4.5" />
                </span>
                <span>
                  <span className="block text-white/60 text-xs">Call us</span>
                  <span className="font-semibold">{PHONE_DISPLAY}</span>
                </span>
              </a>
              <a href={waLink(WA_BOOK)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                <span className="inline-flex w-10 h-10 rounded-xl bg-white/10 items-center justify-center group-hover:bg-marigold transition">
                  <Icon name="whatsapp" className="w-4.5 h-4.5" />
                </span>
                <span>
                  <span className="block text-white/60 text-xs">WhatsApp</span>
                  <span className="font-semibold">Chat & Book Instantly</span>
                </span>
              </a>
              <div className="flex items-center gap-3">
                <span className="inline-flex w-10 h-10 rounded-xl bg-white/10 items-center justify-center">
                  <Icon name="clock" className="w-4.5 h-4.5" />
                </span>
                <span>
                  <span className="block text-white/60 text-xs">Check-in / Check-out</span>
                  <span className="font-semibold">12:00 PM / 11:00 AM</span>
                </span>
              </div>
            </div>
            <div className="mt-auto pt-8 hidden lg:block">
              <img
                src="/images/prem-mandir-2.jpg"
                alt="Temple at night near Hotel Om Divine"
                className="rounded-2xl h-36 w-full object-cover opacity-90"
                loading="lazy"
              />
            </div>
          </div>

          {/* form panel */}
          <div className="lg:col-span-3 p-8 md:p-10">
            {status === "done" ? (
              <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center">
                <span className="inline-flex w-16 h-16 rounded-full bg-wa/15 text-wa items-center justify-center mb-5">
                  <Icon name="check" className="w-8 h-8" />
                </span>
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  WhatsApp should have opened!
                </h3>
                <p className="text-stone-600 text-sm mt-2 max-w-sm">
                  If it didn&apos;t open automatically, tap the button below to send your booking
                  request. Our team typically replies within minutes.
                </p>
                <WaButton href={waLink("Namaste 🙏 I have a booking request for Hotel Om Divine, Vrindavan.")} className="mt-6">
                  Open WhatsApp Again
                </WaButton>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-1">
                  <label htmlFor="bk-name" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Full Name *
                  </label>
                  <input id="bk-name" className={inputCls} placeholder="e.g. Rahul Sharma" value={form.name} onChange={set("name")} />
                  {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="bk-phone" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Mobile Number *
                  </label>
                  <input id="bk-phone" className={inputCls} inputMode="tel" placeholder="10-digit mobile" value={form.phone} onChange={set("phone")} />
                  {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="bk-in" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Check-in Date *
                  </label>
                  <input id="bk-in" type="date" min={today} className={inputCls} value={form.checkin} onChange={set("checkin")} />
                  {errors.checkin && <p className="text-red-600 text-xs mt-1">{errors.checkin}</p>}
                </div>
                <div>
                  <label htmlFor="bk-out" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Check-out Date *
                  </label>
                  <input id="bk-out" type="date" min={form.checkin || today} className={inputCls} value={form.checkout} onChange={set("checkout")} />
                  {errors.checkout && <p className="text-red-600 text-xs mt-1">{errors.checkout}</p>}
                </div>
                <div>
                  <label htmlFor="bk-guests" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Guests
                  </label>
                  <select id="bk-guests" className={inputCls} value={form.guests} onChange={set("guests")}>
                    {["1", "2", "3", "4", "5", "6+"].map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="bk-room" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Room Type
                  </label>
                  <select id="bk-room" className={inputCls} value={form.room} onChange={set("room")}>
                    {["Any / Suggest me", "Deluxe Double Room", "Super Deluxe Room", "Family / Triple Room"].map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="bk-notes" className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Special Requests (optional)
                  </label>
                  <textarea id="bk-notes" rows="3" className={inputCls} placeholder="Darshan plan, extra mattress, early check-in…" value={form.notes} onChange={set("notes")} />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-wa hover:bg-wa-dark disabled:opacity-70 text-white font-semibold text-base px-6 py-4 shadow-lg shadow-wa/30 transition"
                  >
                    <Icon name="whatsapp" className="w-5 h-5" />
                    {status === "sending" ? "Opening WhatsApp…" : "Send Booking Request on WhatsApp"}
                  </button>
                  <p className="text-center text-xs text-stone-500 mt-3">
                    You will be redirected to WhatsApp with your request pre-filled. We confirm
                    within minutes during working hours.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- faq ---------------------------------- */

function Faq() {
  return (
    <section id="faq" className="py-20 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <SectionTitle
          eyebrow="FAQ"
          title="Questions Guests Ask Before Booking"
          hindi="बुकिंग से पहले आम सवाल"
        />
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-stone-200 bg-cream open:bg-white open:shadow-md transition"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 font-semibold text-stone-800 text-[15px]">
                {f.q}
                <span className="text-brand group-open:rotate-45 transition text-xl leading-none">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-sm text-stone-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- footer ---------------------------------- */

function Footer() {
  return (
    <footer id="contact" className="bg-stone-950 text-white/80">
      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <OmMark light />
            <div>
              <div className="font-display text-xl font-bold text-white">Hotel Om Divine</div>
              <div className="text-xs tracking-widest uppercase text-marigold">
                वृंदावन धाम • Vrindavan, U.P.
              </div>
            </div>
          </div>
          <p className="text-sm leading-relaxed max-w-md">
            A clean, family-friendly hotel near Priyakant Ju Temple on Gopalgarh Road, Vrindavan.
            Book directly with us for the best rates, instant confirmation and a warm, personal
            stay in the Dham.
          </p>
          <div className="flex gap-3 mt-6">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hotel Om Divine on Instagram"
              className="inline-flex w-10 h-10 rounded-full border border-white/15 items-center justify-center hover:bg-white/10 hover:text-white transition"
            >
              <Icon name="instagram" className="w-4.5 h-4.5" />
            </a>
            <a
              href={GOOGLE_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hotel Om Divine on Google"
              className="inline-flex w-10 h-10 rounded-full border border-white/15 items-center justify-center hover:bg-white/10 hover:text-white transition font-bold text-sm"
            >
              G
            </a>
            <a
              href={waLink("Namaste 🙏 I want to enquire about Hotel Om Divine, Vrindavan.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp us"
              className="inline-flex w-10 h-10 rounded-full border border-white/15 items-center justify-center hover:bg-white/10 hover:text-wa transition"
            >
              <Icon name="whatsapp" className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {NAV.concat([{ href: "#booking", label: "Book Direct" }]).map((n) => (
              <li key={n.label}>
                <a href={n.href} className="hover:text-marigold transition">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact & Address</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5">
              <Icon name="pin" className="w-4.5 h-4.5 text-marigold shrink-0 mt-0.5" />
              <span>
                Near Priyakant Ju Temple (Lotus Temple), Gopalgarh Road, Vrindavan, District
                Mathura, Uttar Pradesh – 281121
              </span>
            </li>
            <li className="flex gap-2.5">
              <Icon name="phone" className="w-4.5 h-4.5 text-marigold shrink-0 mt-0.5" />
              <a href={PHONE_TEL} className="hover:text-marigold transition font-medium text-white">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Icon name="mail" className="w-4.5 h-4.5 text-marigold shrink-0 mt-0.5" />
              <a href={`mailto:${EMAIL}`} className="hover:text-marigold transition">
                {EMAIL}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Icon name="clock" className="w-4.5 h-4.5 text-marigold shrink-0 mt-0.5" />
              <span>Front desk open 24×7 · Check-in 12 PM</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Hotel Om Divine, Vrindavan. All rights reserved.</p>
          <p>ॐ सर्व भूत हितैषिणी · Book Direct · +91 81910 10541</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------- floating actions ---------------------------------- */

function FloatingActions() {
  return (
    <>
      <a
        href={WA_BOOK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        className="fixed z-40 right-4 bottom-20 md:bottom-6 w-14 h-14 rounded-full bg-wa hover:bg-wa-dark text-white shadow-2xl shadow-wa/40 flex items-center justify-center transition hover:scale-105"
      >
        <Icon name="whatsapp" className="w-7 h-7" />
      </a>
      {/* mobile sticky bottom bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-stone-200 p-2.5 px-3 grid grid-cols-2 gap-2.5">
        <a
          href={PHONE_TEL}
          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-deep/25 text-brand-deep font-semibold py-2.5 text-sm"
        >
          <Icon name="phone" className="w-4 h-4" /> Call Now
        </a>
        <a
          href={WA_BOOK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-wa text-white font-semibold py-2.5 text-sm shadow"
        >
          <Icon name="whatsapp" className="w-4 h-4" /> Book on WhatsApp
        </a>
      </div>
    </>
  );
}

/* ---------------------------------- main ---------------------------------- */

export default function Main() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DirectStrip />
        <About />
        <Rooms />
        <Amenities />
        <Nearby />
        <Gallery />
        <BookingForm />
        <Faq />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
