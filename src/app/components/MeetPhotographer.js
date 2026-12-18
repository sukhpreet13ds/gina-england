import Image from "next/image";
import { RiDoubleQuotesR } from "react-icons/ri";
import { DEFAULT_SITE_CONTENT } from "@/lib/defaultContent";

export default function MeetPhotographer({ content = DEFAULT_SITE_CONTENT.photographer }) {
  return (
    <section className="meet-section" id="about">
      <div className="meet-container">
        <div className="meet-photo-col" data-animate="fadeInUp">
          <Image
            src="/assets/shot13.webp"
            alt="Gina England in the studio"
            width={1000}
            height={666}
            className="meet-photo-img"
            sizes="(max-width: 991px) 100vw, 360px"
          />
        </div>

        <div className="meet-quote-col" data-animate="fadeInUp">
          <RiDoubleQuotesR className="meet-quote-icon" aria-hidden="true" />
          <blockquote className="meet-quote-text">
            {content.quote}
          </blockquote>
          <p className="meet-quote-author">{content.quoteAuthor}</p>
        </div>

        <div className="meet-bio-col" data-animate="fadeInUp">
          <h2 className="meet-bio-heading">{content.heading}</h2>
          <p className="meet-bio-text">{content.bio1}</p>
          <p className="meet-bio-text">{content.bio2}</p>
        </div>
      </div>
    </section>
  );
}
