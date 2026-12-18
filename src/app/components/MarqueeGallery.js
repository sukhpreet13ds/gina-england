"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { DEFAULT_SITE_CONTENT } from "@/lib/defaultContent";

/**
 * Shots 1-13 arranged into mixed-shape columns (single vertical portraits and
 * stacked horizontal pairs) so every image renders at its true aspect ratio
 * with zero cropping.
 */
const GALLERY_COLUMNS = [
  { id: "col-1", type: "tall", items: [{ src: "/assets/pic2.webp", alt: "Studio headshot portrait 2", width: 2832, height: 4256 }] },
  {
    id: "col-2",
    type: "stack",
    items: [
      { src: "/assets/pic1.webp", alt: "Studio headshot portrait 1", width: 4896, height: 3268 },
      { src: "/assets/pic3.webp", alt: "Studio headshot portrait 3", width: 4896, height: 3268 },
    ],
  },
  { id: "col-3", type: "tall", items: [{ src: "/assets/pic5.webp", alt: "Studio headshot portrait 5", width: 2700, height: 4058 }] },
  {
    id: "col-4",
    type: "stack",
    items: [
      { src: "/assets/pic4.webp", alt: "Studio headshot portrait 4", width: 4899, height: 3266 },
      { src: "/assets/pic6.webp", alt: "Studio headshot portrait 6", width: 1800, height: 1202 },
    ],
  },
  { id: "col-5", type: "tall", items: [{ src: "/assets/pic7.webp", alt: "Studio headshot portrait 7", width: 3244, height: 4861 }] },
  {
    id: "col-6",
    type: "stack",
    items: [
      { src: "/assets/pic8.webp", alt: "Studio headshot portrait 8", width: 4897, height: 3268 },
      { src: "/assets/pic9.webp", alt: "Studio headshot portrait 9", width: 4852, height: 3236 },
    ],
  },
  { id: "col-7", type: "tall", items: [{ src: "/assets/pic12.webp", alt: "Studio headshot portrait 12", width: 2832, height: 4256 }] },
  {
    id: "col-8",
    type: "stack",
    items: [
      { src: "/assets/pic10.webp", alt: "Studio headshot portrait 10", width: 4895, height: 3268 },
      { src: "/assets/pic11.webp", alt: "Studio headshot portrait 11", width: 900, height: 601 },
    ],
  },
  { id: "col-9", type: "tall", items: [{ src: "/assets/pic16.webp", alt: "Studio headshot portrait 16", width: 3169, height: 4747 }] },
  {
    id: "col-10",
    type: "stack",
    items: [
      { src: "/assets/pic13.webp", alt: "Studio headshot portrait 13", width: 4895, height: 3268 },
      { src: "/assets/pic14.webp", alt: "Studio headshot portrait 14", width: 1800, height: 1202 },
    ],
  },
  { id: "col-11", type: "tall", items: [{ src: "/assets/pic17.webp", alt: "Studio headshot portrait 17", width: 1985, height: 2982 }] },
  {
    id: "col-12",
    type: "stack",
    items: [
      { src: "/assets/pic15.webp", alt: "Studio headshot portrait 15", width: 4895, height: 3269 },
      { src: "/assets/pic19.webp", alt: "Studio headshot portrait 19", width: 4896, height: 3268 },
    ],
  },
  { id: "col-13", type: "tall", items: [{ src: "/assets/pic18.webp", alt: "Studio headshot portrait 18", width: 2662, height: 4001 }] },
  {
    id: "col-14",
    type: "stack",
    items: [
      { src: "/assets/pic21.webp", alt: "Studio headshot portrait 21", width: 900, height: 601 },
      { src: "/assets/pic22.webp", alt: "Studio headshot portrait 22", width: 4895, height: 3268 },
    ],
  },
  { id: "col-15", type: "tall", items: [{ src: "/assets/pic20.webp", alt: "Studio headshot portrait 20", width: 2832, height: 4256 }] },
  {
    id: "col-16",
    type: "stack",
    items: [
      { src: "/assets/pic23.webp", alt: "Studio headshot portrait 23", width: 4899, height: 3266 },
      { src: "/assets/pic25.webp", alt: "Studio headshot portrait 25", width: 4896, height: 3268 },
    ],
  },
  { id: "col-17", type: "tall", items: [{ src: "/assets/pic24.webp", alt: "Studio headshot portrait 24", width: 3268, height: 4896 }] },
  {
    id: "col-18",
    type: "stack",
    items: [
      { src: "/assets/pic29.webp", alt: "Studio headshot portrait 29", width: 4588, height: 3062 },
      { src: "/assets/pic31.webp", alt: "Studio headshot portrait 31", width: 4896, height: 3268 },
    ],
  },
  { id: "col-19", type: "tall", items: [{ src: "/assets/pic26.webp", alt: "Studio headshot portrait 26", width: 3269, height: 4895 }] },
  {
    id: "col-20",
    type: "stack",
    items: [
      { src: "/assets/pic32.webp", alt: "Studio headshot portrait 32", width: 4896, height: 3268 },
      { src: "/assets/pic33.webp", alt: "Studio headshot portrait 33", width: 4899, height: 3266 },
    ],
  },
  { id: "col-21", type: "tall", items: [{ src: "/assets/pic27.webp", alt: "Studio headshot portrait 27", width: 2226, height: 3345 }] },
  {
    id: "col-22",
    type: "stack",
    items: [
      { src: "/assets/pic35.webp", alt: "Studio headshot portrait 35", width: 4896, height: 3268 },
      { src: "/assets/pic37.webp", alt: "Studio headshot portrait 37", width: 4896, height: 3268 },
    ],
  },
  { id: "col-23", type: "tall", items: [{ src: "/assets/pic28.webp", alt: "Studio headshot portrait 28", width: 3036, height: 4548 }] },
  {
    id: "col-24",
    type: "stack",
    items: [
      { src: "/assets/pic41.webp", alt: "Studio headshot portrait 41", width: 4899, height: 3266 },
      { src: "/assets/pic43.webp", alt: "Studio headshot portrait 43", width: 4899, height: 3266 },
    ],
  },
  { id: "col-25", type: "tall", items: [{ src: "/assets/pic30.webp", alt: "Studio headshot portrait 30", width: 3004, height: 4473 }] },
  {
    id: "col-26",
    type: "stack",
    items: [
      { src: "/assets/pic44.webp", alt: "Studio headshot portrait 44", width: 576, height: 416 },
      { src: "/assets/pic45.webp", alt: "Studio headshot portrait 45", width: 4896, height: 3268 },
    ],
  },
  { id: "col-27", type: "tall", items: [{ src: "/assets/pic34.webp", alt: "Studio headshot portrait 34", width: 3268, height: 4896 }] },
  {
    id: "col-28",
    type: "stack",
    items: [
      { src: "/assets/pic46.webp", alt: "Studio headshot portrait 46", width: 4812, height: 3212 },
      { src: "/assets/pic48.webp", alt: "Studio headshot portrait 48", width: 4899, height: 3266 },
    ],
  },
  { id: "col-29", type: "tall", items: [{ src: "/assets/pic36.webp", alt: "Studio headshot portrait 36", width: 2373, height: 3566 }] },
  { id: "col-30", type: "tall", items: [{ src: "/assets/pic38.webp", alt: "Studio headshot portrait 38", width: 2430, height: 3652 }] },
  { id: "col-31", type: "tall", items: [{ src: "/assets/pic39.webp", alt: "Studio headshot portrait 39", width: 3269, height: 4895 }] },
  { id: "col-32", type: "tall", items: [{ src: "/assets/pic40.webp", alt: "Studio headshot portrait 40", width: 3268, height: 4896 }] },
  { id: "col-33", type: "tall", items: [{ src: "/assets/pic42.webp", alt: "Studio headshot portrait 42", width: 3268, height: 4896 }] },
  { id: "col-34", type: "tall", items: [{ src: "/assets/pic47.webp", alt: "Studio headshot portrait 47", width: 3269, height: 4895 }] },
];

const AUTO_SPEED_PX_PER_SEC = 52;

export default function MarqueeGallery({ content = DEFAULT_SITE_CONTENT.gallery }) {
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
            {content.titleLine1}
            <br />
            {content.titleLine2}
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
