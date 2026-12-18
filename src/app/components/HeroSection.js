"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { openContactModal } from "./ContactModal";
import { DEFAULT_SITE_CONTENT } from "@/lib/defaultContent";

function spring(s, target, k = 0.07, d = 0.68) {
  s.vel += (target - s.pos) * k;
  s.vel *= d;
  s.pos += s.vel;
  return Math.abs(s.vel) + Math.abs(target - s.pos) < 0.05;
}

export default function HeroSection({ content = DEFAULT_SITE_CONTENT.hero }) {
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
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-left">
          <h1 ref={titleRef} className="hero-title">
            <span className="hero-title-line">{renderChars(content.titleLine1)}</span>
            <br />
            <span className="hero-title-line">{renderChars(content.titleLine2)}</span>
          </h1>

          <p className="hero-location">{content.location}</p>

          <h2 className="hero-subtitle" data-animate="fadeInUp">
            {content.subtitleLine1}
            <br />
            <span className="hero-subtitle-accent">{content.subtitleAccent}</span>
          </h2>

          <p className="hero-description" data-animate="fadeInUp">
            {content.description}
          </p>

          <Link
            href="#contact"
            className="hero-cta"
            onClick={(e) => {
              e.preventDefault();
              openContactModal("Pricing & Session Inquiry");
            }}
          >
            {content.ctaLabel}
          </Link>
        </div>

        <div className="hero-right">
          <div className="hero-image-wrapper">
            <Image
              src="/assets/heroGinaRightBG.webp"
              alt="Gina England professional headshot portrait"
              width={1029}
              height={685}
              priority
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
