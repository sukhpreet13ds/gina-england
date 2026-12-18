import Image from "next/image";
import { DEFAULT_SITE_CONTENT } from "@/lib/defaultContent";

const EXPERIENCE_SHOTS = [
  { src: "/assets/pic45.webp", alt: "Headshot experience 1", width: 1000, height: 666, tilt: "-11deg", shift: "-20px" },
  { src: "/assets/shot5.webp", alt: "Headshot experience 2", width: 1500, height: 998, tilt: "7deg", shift: "24px" },
  { src: "/assets/pic8.webp", alt: "Headshot experience 3", width: 1235, height: 896, tilt: "-9deg", shift: "-18px" },
];

const EXPERIENCE_STEPS = [
  {
    num: "01",
    title: "PLAN",
    description:
      "We'll talk through where your images will live, what to wear, and the impression you want to make.",
  },
  {
    num: "02",
    title: "SHOOT",
    description:
      "Clear, encouraging direction makes posing and expression feel natural—not forced.",
  },
  {
    num: "03",
    title: "SELECT",
    description:
      "Choose the images that feel most like you, then receive a refined, professional final result.",
  },
];

export default function ExperienceSection({ content = DEFAULT_SITE_CONTENT.experience }) {
  const steps = content.steps || EXPERIENCE_STEPS;
  return (
    <section className="experience-section">
      <div className="experience-container">
        <div className="experience-left" aria-label="Session photography showcase">
          <div className="experience-loop-viewport">
            <div className="experience-loop-track">
              <div className="experience-loop-set">
                {EXPERIENCE_SHOTS.map((shot, index) => (
                  <div
                    key={index}
                    className="experience-card"
                    style={{ "--card-tilt": shot.tilt, "--card-shift": shot.shift }}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      className="experience-card-img"
                      sizes="(max-width: 576px) 190px, (max-width: 991px) 220px, 340px"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="experience-right">
          <span className="experience-eyebrow" data-animate="fadeInUp">{content.eyebrow}</span>
          <h2 className="experience-heading" data-animate="fadeInUp">
            {content.headingLine1}
            <br />
            {content.headingLine2}
          </h2>
          <p className="experience-intro" data-animate="fadeInUp">
            {content.introLine1}
            <br />
            {content.introLine2}
          </p>

          <div className="experience-steps">
            {steps.map((step) => (
              <div key={step.num} className="experience-step" data-animate="fadeInUp">
                <span className="experience-step-num">{step.num}</span>
                <div className="experience-step-content">
                  <h3 className="experience-step-title">{step.title}</h3>
                  <p className="experience-step-desc">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
