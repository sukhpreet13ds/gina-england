"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiMinus, FiPlus } from "react-icons/fi";
import { openContactModal } from "./ContactModal";

/**
 * Easy-to-update image imports/paths for each session type.
 * Replace any entry below with its final image path when ready.
 */
const SESSION_IMAGES = {
  classic: [
    { src: "/assets/shot1.webp", alt: "The Classic headshot example 1", width: 500, height: 751 },
    { src: "/assets/shot13.webp", alt: "The Classic headshot example 2", width: 1500, height: 998 },
    { src: "/assets/shot3.webp", alt: "The Classic headshot example 3", width: 500, height: 751 },
  ],
  signature: [
    { src: "/assets/shot4.webp", alt: "The Signature headshot example 1", width: 1000, height: 666 },
    { src: "/assets/shot5.webp", alt: "The Signature headshot example 2", width: 1500, height: 998 },
    { src: "/assets/shot6.webp", alt: "The Signature headshot example 3", width: 1000, height: 666 },
  ],
  team: [
    { src: "/assets/shot7.png", alt: "Team & Corporate headshot example 1", width: 1235, height: 896 },
    { src: "/assets/shot8.png", alt: "Team & Corporate headshot example 2", width: 1173, height: 797 },
    { src: "/assets/shot9.png", alt: "Team & Corporate headshot example 3", width: 741, height: 1155 },
  ],
};

const SESSIONS_DATA = [
  {
    id: "classic",
    title: "The Classic",
    subtitle: "(One Great Headshot)",
    subtitleInline: true,
    description:
      "A focused studio session for anyone looking for a fresh, professional headshot. One outfit shot on a solid background, and your choice of one final edited image. This session keeps the process simple while making sure you look your best.",
    ctaLabel: "STARTING AT $135",
    ctaHref: "#contact",
    images: SESSION_IMAGES.classic,
  },
  {
    id: "signature",
    title: "The Signature",
    subtitle: "(More Variety, More Options)",
    subtitleInline: true,
    description:
      "A longer studio session with the flexibility to capture multiple looks and expressions. Ideal for professionals who want a few different headshots for their professional profiles and various business needs.",
    ctaLabel: "CONTACT FOR PRICING",
    ctaHref: "#contact",
    images: SESSION_IMAGES.signature,
  },
  {
    id: "team",
    title: "Team & Corporate Headshots",
    subtitle: "(Professional Headshots for Small and Large Groups)",
    subtitleInline: false,
    description:
      "Professional headshots for businesses, teams, and organizations to ensure a consistent look across your company. Small group sessions are offered in studio only. Large group and high volume sessions may be scheduled on site or in studio. These sessions are custom designed based upon client needs and studio options. Ask Gina for details.",
    ctaLabel: "CONTACT FOR PRICING",
    ctaHref: "#contact",
    images: SESSION_IMAGES.team,
  },
];

export default function SessionsAccordion() {
  const [openItems, setOpenItems] = useState({
    classic: true,
    signature: true,
    team: true,
  });
  const [touchedItems, setTouchedItems] = useState({
    classic: false,
    signature: false,
    team: false,
  });

  const toggleItem = (id) => {
    setTouchedItems((prev) => ({
      ...prev,
      [id]: true,
    }));
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="sessions-section" id="choose-session">
      <div className="sessions-container">
        <div className="sessions-header">
          <span className="sessions-eyebrow" data-animate="fadeInUp">CHOOSE YOUR SESSION</span>
          <h2 className="sessions-heading" data-animate="fadeInUp">
            One focus.
            <br />
            <span className="sessions-heading-muted">Three ways to work.</span>
          </h2>
        </div>

        <div className="sessions-list">
          {SESSIONS_DATA.map((session) => {
            const isOpen = Boolean(openItems[session.id]);
            const isTouched = Boolean(touchedItems[session.id]);

            return (
              <div
                key={session.id}
                className={`accordion-item ${isOpen ? "is-open" : ""}`}
                data-animate="fadeInUp"
              >
                <div className="accordion-row">
                  <button
                    type="button"
                    className="accordion-trigger"
                    onClick={() => toggleItem(session.id)}
                    aria-expanded={isOpen}
                    aria-controls={`session-panel-${session.id}`}
                  >
                    <span className="accordion-indicator" aria-hidden="true">
                      {isTouched ? (
                        isOpen ? (
                          <FiMinus className="accordion-icon-minus" />
                        ) : (
                          <FiPlus className="accordion-icon-plus" />
                        )
                      ) : null}
                    </span>

                    {!isOpen && session.images[0] && (
                      <span className="accordion-closed-thumb">
                        <Image
                          src={session.images[0].src}
                          alt={session.images[0].alt}
                          width={session.images[0].width}
                          height={session.images[0].height}
                          className="accordion-closed-thumb-img"
                        />
                      </span>
                    )}

                    <span className="accordion-title-group">
                      <span className="accordion-title">{session.title}</span>
                      {session.subtitleInline ? (
                        <span className="accordion-subtitle"> {session.subtitle}</span>
                      ) : (
                        <span className="accordion-subtitle accordion-subtitle--block">
                          {session.subtitle}
                        </span>
                      )}
                      {!isOpen && (
                        <span className="accordion-closed-desc">{session.description}</span>
                      )}
                    </span>
                  </button>

                  <Link
                    href={session.ctaHref}
                    className="accordion-cta"
                    onClick={(e) => {
                      e.preventDefault();
                      openContactModal(session.title);
                    }}
                  >
                    {session.ctaLabel}
                  </Link>
                </div>

                <div
                  id={`session-panel-${session.id}`}
                  className={`accordion-collapse ${isOpen ? "is-open" : ""}`}
                >
                  <div className="accordion-collapse-inner">
                    <div className="accordion-body">
                      <p className="accordion-description">{session.description}</p>

                      <div className="accordion-images-scroll">
                        {session.images.map((img, idx) => (
                          <div key={`${session.id}-img-${idx}`} className="accordion-image-frame">
                            <Image
                              src={img.src}
                              alt={img.alt}
                              width={img.width}
                              height={img.height}
                              className="accordion-image"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
