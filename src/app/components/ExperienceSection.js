import Image from "next/image";

const EXPERIENCE_SHOTS = [
  { src: "/assets/shot2.webp", alt: "Headshot experience 1", width: 1000, height: 666, tilt: "-11deg", shift: "-20px" },
  { src: "/assets/shot4.webp", alt: "Headshot experience 2", width: 1000, height: 666, tilt: "7deg", shift: "24px" },
  { src: "/assets/shot5.webp", alt: "Headshot experience 3", width: 1500, height: 998, tilt: "-9deg", shift: "-18px" },
  { src: "/assets/shot7.png", alt: "Headshot experience 4", width: 1235, height: 896, tilt: "8deg", shift: "22px" },
  { src: "/assets/shot8.png", alt: "Headshot experience 5", width: 1173, height: 797, tilt: "-10deg", shift: "-20px" },
  { src: "/assets/shot10.png", alt: "Headshot experience 6", width: 852, height: 578, tilt: "6deg", shift: "20px" },
  { src: "/assets/shot11.png", alt: "Headshot experience 7", width: 1097, height: 754, tilt: "-11deg", shift: "-18px" },
  { src: "/assets/shot13.webp", alt: "Headshot experience 8", width: 1500, height: 998, tilt: "7deg", shift: "22px" },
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

export default function ExperienceSection() {
  const renderCards = (prefix) =>
    EXPERIENCE_SHOTS.map((shot, index) => (
      <div
        key={`${prefix}-${index}`}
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
    ));

  return (
    <section className="experience-section" id="about">
      <div className="experience-container">
        <div className="experience-left" aria-label="Session photography showcase">
          <div className="experience-loop-viewport">
            <div className="experience-loop-track">
              <div className="experience-loop-set">{renderCards("exp-a")}</div>
              <div className="experience-loop-set" aria-hidden="true">
                {renderCards("exp-b")}
              </div>
            </div>
          </div>
        </div>

        <div className="experience-right">
          <span className="experience-eyebrow" data-animate="fadeInUp">THE EXPERIENCE</span>
          <h2 className="experience-heading" data-animate="fadeInUp">
            No modeling
            <br />
            experience required.
          </h2>
          <p className="experience-intro" data-animate="fadeInUp">
            You don&apos;t need to know what to do in front of the camera.
            <br />
            That&apos;s my job.
          </p>

          <div className="experience-steps">
            {EXPERIENCE_STEPS.map((step) => (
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
