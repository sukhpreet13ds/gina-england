"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { openContactModal } from "./ContactModal";

const NAV_LINKS = [
  { label: "Sessions", href: "#sessions" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
];

const MOBILE_MENU_PHOTOS = [
  {
    src: "/assets/shot1.webp",
    alt: "Headshot portrait 1",
    width: 500,
    height: 751,
    className: "mobile-menu-photo mobile-menu-photo--1",
  },
  {
    src: "/assets/shot2.webp",
    alt: "Headshot portrait 2",
    width: 1000,
    height: 666,
    className: "mobile-menu-photo mobile-menu-photo--2",
  },
  {
    src: "/assets/shot4.webp",
    alt: "Headshot portrait 3",
    width: 1000,
    height: 666,
    className: "mobile-menu-photo mobile-menu-photo--3",
  },
  {
    src: "/assets/shot6.webp",
    alt: "Headshot portrait 4",
    width: 1000,
    height: 666,
    className: "mobile-menu-photo mobile-menu-photo--4",
  },
  {
    src: "/assets/shot3.webp",
    alt: "Headshot portrait 5",
    width: 500,
    height: 751,
    className: "mobile-menu-photo mobile-menu-photo--5",
  },
  {
    src: "/assets/shot5.webp",
    alt: "Headshot portrait 6",
    width: 1500,
    height: 998,
    className: "mobile-menu-photo mobile-menu-photo--6",
  },
  {
    src: "/assets/shot8.png",
    alt: "Headshot portrait 7",
    width: 1173,
    height: 797,
    className: "mobile-menu-photo mobile-menu-photo--7",
  },
  {
    src: "/assets/shot7.png",
    alt: "Headshot portrait 8",
    width: 1235,
    height: 896,
    className: "mobile-menu-photo mobile-menu-photo--8",
  },
  {
    src: "/assets/shot9.png",
    alt: "Headshot portrait 9",
    width: 741,
    height: 1155,
    className: "mobile-menu-photo mobile-menu-photo--9",
  },
  {
    src: "/assets/shot10.png",
    alt: "Headshot portrait 10",
    width: 852,
    height: 578,
    className: "mobile-menu-photo mobile-menu-photo--10",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    const handleNavClick = (e, href, closeMobile = false) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", href);
      }
      if (closeMobile) setMenuOpen(false);
    }
  };

  return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (e, href, closeMobile = false) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", href);
      }
      if (closeMobile) setMenuOpen(false);
    }
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <Link href="/" className="navbar-logo" aria-label="Gina England Photography Home">
            <Image
              src="/assets/ginaLogo.svg"
              alt="Gina England Photography"
              width={210}
              height={49}
              priority
              className="navbar-logo-img"
            />
          </Link>

          <nav className="navbar-links" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="navbar-link"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="navbar-actions">
            <Link
              href="#contact"
              className="navbar-cta"
              onClick={(e) => {
                e.preventDefault();
                openContactModal();
              }}
            >
              <span>CONTACT</span>
              <FiArrowUpRight className="navbar-cta-icon" aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="navbar-burger"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
            >
              <svg
                width="30"
                height="14"
                viewBox="0 0 30 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <line
                  x1="1"
                  y1="3"
                  x2="29"
                  y2="3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1="10"
                  y1="11"
                  x2="29"
                  y2="11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav-panel"
        className={`mobile-menu-backdrop ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setMenuOpen(false);
        }}
      >
        <div className="mobile-menu-panel" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <button
            type="button"
            className="mobile-menu-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <IoClose size={30} aria-hidden="true" />
          </button>

          <nav className="mobile-menu-nav" aria-label="Mobile Menu Links">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="mobile-menu-link"
                onClick={(e) => handleNavClick(e, item.href, true)}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="#contact"
              className="mobile-menu-cta"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                openContactModal();
              }}
            >
              <span>CONTACT</span>
              <FiArrowUpRight size={24} aria-hidden="true" />
            </Link>
          </nav>

          <div className="mobile-menu-collage" aria-hidden="true">
            {MOBILE_MENU_PHOTOS.map((photo, idx) => (
              <div key={idx} className={photo.className}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className="mobile-menu-photo-img"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
