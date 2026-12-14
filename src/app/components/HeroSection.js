"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { openContactModal } from "./ContactModal";

function spring(s, target, k = 0.07, d = 0.68) {
  s.vel += (target - s.pos) * k;
  s.vel *= d;
  s.pos += s.vel;
  return Math.abs(s.vel) + Math.abs(target - s.pos) < 0.05;
}

export default function HeroSection() {
  const titleRef = useRef(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;

    const chars = Array.from(el.querySelectorAll(".hero-char"));
    if (chars.length === 0) return;

    const st = chars.map(() => ({ pos: -100, vel: 0, op: 0, opv: 0 }));
    let f = 0;
    let rafId = null;

    const tick = () => {
      f++;
      let done = true;
      chars.forEach((ch, i) => {
        if (f < i * 3) {
          done = false;
          return;
        }
        if (!spring(st[i], 0, 0.07, 0.68)) done = false;
        st[i].opv += (1 - st[i].op) * 0.09;
        st[i].opv *= 0.72;
        st[i].op += st[i].opv;
        ch.style.transform = `translateY(${st[i].pos}px)`;
        ch.style.opacity = st[i].op;
      });
      if (!done) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const renderChars = (text) =>
    text.split("").map((ch, idx) => (
      <span
        key={idx}
        className="hero-char"
        style={{ display: "inline-block", whiteSpace: "pre", opacity: 0 }}
      >
        {ch}
      </span>
    ));

  return (
    <section className="hero-section" id="sessions">
      <div className="hero-container">
        <div className="hero-left">
          <h1 ref={titleRef} className="hero-title">
            <span className="hero-title-line">{renderChars("Professional")}</span>
            <br />
            <span className="hero-title-line">{renderChars("Headshots")}</span>
          </h1>

          <p className="hero-location">OCALA, FLORIDA &bull; STUDIO &amp; ON-SITE</p>

          <h2 className="hero-subtitle" data-animate="fadeInUp">
            Look like yourself.
            <br />
            <span className="hero-subtitle-accent">At your best.</span>
          </h2>

          <p className="hero-description" data-animate="fadeInUp">
            Whether you are stepping into a new role or refreshing your brand, a great headshot
            is up-to-date, highlights your personality, and is unmistakably YOU.
          </p>

          <Link
            href="#contact"
            className="hero-cta"
            onClick={(e) => {
              e.preventDefault();
              openContactModal("Pricing & Session Inquiry");
            }}
          >
            CONTACT FOR PRICING
          </Link>
        </div>

        <div className="hero-right">
          <div className="hero-image-wrapper">
            <Image
              src="/assets/heroGinaRight.webp"
              alt="Gina England professional headshot portrait"
              width={1029}
              height={685}
              priority
              className="hero-image"
            />

            <div className="hero-image-badge">
              CONFIDENT. APPROACHABLE. YOU.
            </div>

            <span className="hero-image-vertical-text" aria-hidden="true">
              HEADSHOTS WITH PRESENCE &bull; SINCE 2012
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
