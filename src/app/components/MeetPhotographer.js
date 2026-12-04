import Image from "next/image";
import { RiDoubleQuotesR } from "react-icons/ri";

export default function MeetPhotographer() {
  return (
    <section className="meet-section" id="photographer">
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
            My goal is to help you feel confident during your session and proud of the image you
            share with the world.
          </blockquote>
          <p className="meet-quote-author">&mdash; GINA ENGLAND, PHOTOGRAPHER</p>
        </div>

        <div className="meet-bio-col" data-animate="fadeInUp">
          <h2 className="meet-bio-heading">Meet your photographer</h2>
          <p className="meet-bio-text">
            I believe the best headshots happen when you feel seen&mdash;not staged. My approach
            is calm, collaborative, and built around helping real people look relaxed and capable
            in front of the camera.
          </p>
          <p className="meet-bio-text">
            Located just minutes from Downtown Ocala Square, the studio offers a welcoming,
            comfortable space where you can feel confident and capture a professional headshot
            that feels like you.
          </p>
        </div>
      </div>
    </section>
  );
}
