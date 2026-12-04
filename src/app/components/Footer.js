"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowUp } from "react-icons/fi";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="footer-top-bar">
        <div className="footer-top-inner">
          <span>OCALA, FLORIDA</span>
          <span>IN STUDIO</span>
          <span>BY APPOINTMENT</span>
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
            COPYRIGHT &copy; 2026 GINA ENGLAND PHOTOGRAPHY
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
