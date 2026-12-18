"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiMinus, FiPlus } from "react-icons/fi";
import { openContactModal } from "./ContactModal";
import { DEFAULT_SITE_CONTENT } from "@/lib/defaultContent";

const SESSION_IMAGES = {
  classic: [
    { src: "/assets/classA.webp", alt: "The Classic headshot thumbnail", width: 500, height: 751 },
    { src: "/assets/classB.webp", alt: "The Classic headshot example 1", width: 1500, height: 998 },
    { src: "/assets/classC.webp", alt: "The Classic headshot example 2", width: 500, height: 751 },
    { src: "/assets/classD.webp", alt: "The Classic headshot example 3", width: 1000, height: 666 },
  ],
  signature: [
    { src: "/assets/signA.webp", alt: "The Signature headshot thumbnail", width: 1000, height: 666 },
    { src: "/assets/signB.webp", alt: "The Signature headshot example 1", width: 1500, height: 998 },
    { src: "/assets/signC.webp", alt: "The Signature headshot example 2", width: 1000, height: 666 },
    { src: "/assets/signD.webp", alt: "The Signature headshot example 3", width: 1235, height: 896 },
  ],
  team: [
    { src: "/assets/accA.webp", alt: "Team & Corporate headshot thumbnail", width: 1235, height: 896 },
    { src: "/assets/accA2.webp", alt: "Team & Corporate headshot example 1", width: 1173, height: 797 },
    { src: "/assets/accA3.webp", alt: "Team & Corporate headshot example 2", width: 741, height: 1155 },
    { src: "/assets/accA4.webp", alt: "Team & Corporate headshot example 3", width: 1000, height: 666 },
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

export default function SessionsAccordion({ content = DEFAULT_SITE_CONTENT.sessions }) {
  const [openItems, setOpenItems] = useState({
    classic: false,
    signature: false,
    team: false,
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

  const sessionsList = SESSIONS_DATA.map((session, idx) => {
    const override = content.items?.[idx];
    return override ? { ...session, ...override } : session;
  });

  return (
    <section className="sessions-section" id="sessions">
      <div className="sessions-container">
        <div className="sessions-header">
          <span className="sessions-eyebrow" data-animate="fadeInUp">{content.eyebrow}</span>
          <h2 className="sessions-heading" data-animate="fadeInUp">
            {content.headingLine1}
            <br />
            <span className="sessions-heading-muted">{content.headingLine2}</span>
          </h2>
        </div>

        <div className="sessions-list">
          {sessionsList.map((session) => {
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
