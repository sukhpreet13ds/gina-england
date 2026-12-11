"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * Shots 1-13 arranged into mixed-shape columns (single vertical portraits and
 * stacked horizontal pairs) so every image renders at its true aspect ratio
 * with zero cropping.
 */
const GALLERY_COLUMNS = [
  {
    id: "col-1",
    type: "tall",
    items: [
      { src: "/assets/shot1.webp", alt: "Studio headshot portrait 1", width: 500, height: 751 },
    ],
  },
  {
    id: "col-2",
    type: "stack",
    items: [
      { src: "/assets/shot2.webp", alt: "Studio headshot portrait 2", width: 1000, height: 666 },
      { src: "/assets/shot4.webp", alt: "Studio headshot portrait 4", width: 1000, height: 666 },
    ],
  },
  {
    id: "col-3",
    type: "tall",
    items: [
      { src: "/assets/shot3.webp", alt: "Studio headshot portrait 3", width: 500, height: 751 },
    ],
  },
  {
    id: "col-4",
    type: "stack",
    items: [
      { src: "/assets/shot5.webp", alt: "Studio headshot portrait 5", width: 1500, height: 998 },
      { src: "/assets/shot6.webp", alt: "Studio headshot portrait 6", width: 1000, height: 666 },
    ],
  },
  {
    id: "col-5",
    type: "tall",
    items: [
      { src: "/assets/shot9.png", alt: "Studio headshot portrait 9", width: 741, height: 1155 },
    ],
  },
  {
    id: "col-6",
    type: "stack",
    items: [
      { src: "/assets/shot7.png", alt: "Studio headshot portrait 7", width: 1235, height: 896 },
      { src: "/assets/shot8.png", alt: "Studio headshot portrait 8", width: 1173, height: 797 },
    ],
  },
  {
    id: "col-7",
    type: "tall",
    items: [
      { src: "/assets/shot12.png", alt: "Studio headshot portrait 12", width: 500, height: 840 },
    ],
  },
  {
    id: "col-8",
    type: "stack",
    items: [
      { src: "/assets/shot10.png", alt: "Studio headshot portrait 10", width: 852, height: 578 },
      { src: "/assets/shot11.png", alt: "Studio headshot portrait 11", width: 1097, height: 754 },
    ],
  },
  {
    id: "col-9",
    type: "wide",
    items: [
      { src: "/assets/shot13.webp", alt: "Studio headshot portrait 13", width: 1500, height: 998 },
    ],
  },
];

const AUTO_SPEED_PX_PER_SEC = 52;

export default function MarqueeGallery() {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const firstSetRef = useRef(null);

  const offsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastPointerXRef = useRef(0);
  const velocityRef = useRef(0);
  const lastMoveTimeRef = useRef(0);

  useEffect(() => {
    let animationFrameId;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const track = trackRef.current;
      const firstSet = firstSetRef.current;

      if (track && firstSet) {
        const trackStyles = window.getComputedStyle(track);
        const gap = parseFloat(trackStyles.columnGap || trackStyles.gap || "0");
        const loopWidth = firstSet.offsetWidth + gap;

        if (loopWidth > 0) {
          if (!isDraggingRef.current) {
            if (Math.abs(velocityRef.current) > 1) {
              offsetRef.current += velocityRef.current * dt;
              velocityRef.current *= Math.pow(0.05, dt);
            } else {
              velocityRef.current = 0;
              offsetRef.current += AUTO_SPEED_PX_PER_SEC * dt;
            }
          }

          while (offsetRef.current >= loopWidth) {
            offsetRef.current -= loopWidth;
          }
          while (offsetRef.current < 0) {
            offsetRef.current += loopWidth;
          }

          track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
        }
      }

      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    isDraggingRef.current = true;
    lastPointerXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    velocityRef.current = 0;
    viewportRef.current?.setPointerCapture(e.pointerId);
    viewportRef.current?.classList.add("is-dragging");
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dt = Math.max((now - lastMoveTimeRef.current) / 1000, 0.008);

    offsetRef.current -= dx;
    velocityRef.current = -dx / dt;

    lastPointerXRef.current = e.clientX;
    lastMoveTimeRef.current = now;
  };

  const handlePointerUp = (e) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (viewportRef.current?.hasPointerCapture(e.pointerId)) {
      viewportRef.current.releasePointerCapture(e.pointerId);
    }
    viewportRef.current?.classList.remove("is-dragging");
  };

  const renderColumns = (prefix) =>
    GALLERY_COLUMNS.map((col) => (
      <div key={`${prefix}-${col.id}`} className={`marquee-col marquee-col--${col.type}`}>
        {col.items.map((item) => (
          <div key={`${prefix}-${item.src}`} className="marquee-card">
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              draggable={false}
              className="marquee-img"
              sizes="(max-width: 576px) 70vw, (max-width: 991px) 42vw, 320px"
            />
          </div>
        ))}
      </div>
    ));

  return (
    <section className="gallery-section" id="portfolio">
      <div className="gallery-header-container">
        <div className="gallery-header-spacer" aria-hidden="true" />
        <div className="gallery-header-content">
          <h2 className="gallery-title" data-animate="fadeInUp">
            Your headshot speaks
            <br />
            before you do.
          </h2>
          {/* <p className="gallery-description" data-animate="fadeInUp">
            Whether you are stepping into a new role, refreshing your brand, or bringing a whole
            team into focus, your image should feel capable, current, and unmistakably you.
          </p> */}
        </div>
      </div>

      <div
        ref={viewportRef}
        className="marquee-viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="region"
        aria-label="Client headshot portfolio gallery"
      >
        <div ref={trackRef} className="marquee-track">
          <div ref={firstSetRef} className="marquee-set">
            {renderColumns("a")}
          </div>
          <div className="marquee-set" aria-hidden="true">
            {renderColumns("b")}
          </div>
        </div>
      </div>
    </section>
  );
}
