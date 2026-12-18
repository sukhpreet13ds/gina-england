"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowUp } from "react-icons/fi";
import { DEFAULT_SITE_CONTENT } from "@/lib/defaultContent";

export default function Footer({ content = DEFAULT_SITE_CONTENT.footer }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="footer-top-bar">
        <div className="footer-top-inner">
          <span>{content.leftText}</span>
          <span>{content.centerText}</span>
          <span>{content.rightText}</span>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="footer-bottom-inner">
          <Link href="/" className="footer-logo" aria-label="Gina England Photography Home">
            <Image
              src="/assets/ginaLogo.svg"
              alt="Gina England Photography"
              width={210}
              height={49}
              className="footer-logo-img"
            />
          </Link>

          <p className="footer-copyright">
            {content.copyright}
          </p>

          <button
            type="button"
            className="footer-back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <FiArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
