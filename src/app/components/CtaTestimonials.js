"use client";

import Image from "next/image";
import Link from "next/link";
import { FaQuoteRight } from "react-icons/fa";
import { openContactModal } from "./ContactModal";
import { DEFAULT_SITE_CONTENT } from "@/lib/defaultContent";

const TESTIMONIALS = [
  {
    id: "sarah",
    quote:
      "\"I've always hated having my photo taken, but this was a complete game-changer. Within 20 minutes, we had a series of sharp, confident shots that instantly elevated my LinkedIn and company website. The direction during the shoot was top-notch—no awkward stiff poses, just natural, high-impact results.\"",
    name: "Sarah Jenkins",
    role: "VP of Marketing",
    avatar: "/assets/shot1.webp",
    avatarWidth: 500,
    avatarHeight: 751,
  },
  {
    id: "marcus",
    quote:
      "Finding a photographer who understands how to capture genuine warmth without losing that professional edge is rare. The atmosphere was incredibly relaxed, and the final edits were delivered way faster than I expected. My new headshots have already helped me stand out to fresh clients!",
    name: "Marcus Chen",
    role: "Brand Strategist & Consultant",
    avatar: "/assets/shot4.webp",
    avatarWidth: 1000,
    avatarHeight: 666,
  },
  {
    id: "david",
    quote:
      "We booked a full-day session for our entire team of 15, and the experience couldn't have been smoother. Everyone left feeling confident, and the visual consistency across our team page is fantastic. Exceptional attention to detail from start to finish.",
    name: "David Miller",
    role: "Founder & CEO, Apex Digital",
    avatar: "/assets/shot6.webp",
    avatarWidth: 1000,
    avatarHeight: 666,
  },
];

export default function CtaTestimonials({ content = DEFAULT_SITE_CONTENT.ctaTestimonials }) {
  const testimonials = TESTIMONIALS.map((item, idx) => {
    const override = content.testimonials?.[idx];
    return override ? { ...item, ...override } : item;
  });

  return (
    <section className="cta-testimonials-section" id="contact">
      <div className="cta-testimonials-overlay" aria-hidden="true" />

      <div className="cta-testimonials-container">
        <div className="cta-header">
          <span className="cta-eyebrow" data-animate="fadeInUp">{content.eyebrow}</span>
          <h2 className="cta-heading" data-animate="fadeInUp">
            {content.headingLine1}
            <br />
            {content.headingLine2}
          </h2>
          <p className="cta-subtext" data-animate="fadeInUp">
            {content.subtext}
          </p>
          <Link
            href="#choose-session"
            className="cta-button"
            data-animate="fadeInUp"
            onClick={(e) => {
              e.preventDefault();
              openContactModal("Plan Your Session");
            }}
          >
            {content.buttonLabel}
          </Link>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <article key={item.id} className="testimonial-card" data-animate="fadeInUp">
              <p className="testimonial-quote">{item.quote}</p>

              <div className="testimonial-footer">
                <div className="testimonial-author">
                  {/* <div className="testimonial-avatar-wrap">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      width={item.avatarWidth}
                      height={item.avatarHeight}
                      className="testimonial-avatar"
                    />
                  </div> */}
                  <div>
                    <h3 className="testimonial-name">{item.name}</h3>
                    <p className="testimonial-role">{item.role}</p>
                  </div>
                </div>

                <FaQuoteRight className="testimonial-quote-mark" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
