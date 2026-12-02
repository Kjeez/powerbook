"use client";

import { useEffect, useState } from "react";

/** Client-supplied banners in public/banners — the Power Book banner opens the site. */
const BANNERS = [
  { src: "/banners/01-powerbook.jpg", alt: "Power Book — power bank diary. Stay charged, stay productive." },
  { src: "/banners/02-fingerprint-lock.jpg", alt: "Fingerprint Lock Diary with 10000mAh power bank and premium gift box" },
  { src: "/banners/03-corporate-gifting.jpg", alt: "Power Bank for a smarter tomorrow — perfect for corporate gifting" },
  { src: "/banners/04-executive-portfolio.jpg", alt: "Executive Portfolio — organize, protect, impress" },
  { src: "/banners/05-executive-portfolio-detail.jpg", alt: "Executive Portfolio — premium craftsmanship in four colours" },
];

export default function HeroBanner() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = BANNERS.length;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <div
      className="hb"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="hb-track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {BANNERS.map((b, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={b.src}
            src={b.src}
            alt={b.alt}
            className="hb-slide"
            loading={k === 0 ? "eager" : "lazy"}
            aria-hidden={k !== i}
          />
        ))}
      </div>
      <button type="button" className="hb-arrow hb-prev" aria-label="Previous banner" onClick={() => setI((i - 1 + n) % n)}>
        ‹
      </button>
      <button type="button" className="hb-arrow hb-next" aria-label="Next banner" onClick={() => setI((i + 1) % n)}>
        ›
      </button>
      <div className="hb-dots">
        {BANNERS.map((b, k) => (
          <button
            type="button"
            key={b.src}
            className={k === i ? "on" : ""}
            aria-label={`Show banner ${k + 1}`}
            onClick={() => setI(k)}
          />
        ))}
      </div>
    </div>
  );
}
