import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/data/site";
import { resume } from "@/data/resume";
import { asset } from "@/lib/paths";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Keshav Singh: graphics research, rendering projects, education, and experience at IIIT Delhi.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <div className="page about-page">
      <PageIntro
        eyebrow="03 / About"
        title="A graphics programmer who likes the whole stack."
        intro="I care about the frame, the data that gets there, and the tools that make both easier to reason about."
      />

      <div className="wrap about-grid">
        <div className="about-copy">
          <p className="lead">
            I am a B.Tech student in Computer Science and Artificial Intelligence
            at IIIT Delhi, working mostly on real-time rendering and graphics
            systems.
          </p>
          <p>
            My work sits between the GPU and the code that feeds it: Vulkan
            engines, procedural worlds, path tracers, and small tools that make a
            technique easier to see. I like projects where the result is visible
            on screen but the interesting part is the pipeline underneath.
          </p>
          <p>
            I spent May to December 2025 as a research intern in the Graphics
            Research Group at IIITD, working on zero-shot 3D motion transfer from
            video to sketches. I have also led a DD Robocon team, co-taught a
            seven-week web development series, and run an ESP32 Bluetooth HID
            workshop.
          </p>
          <div className="button-row">
            <a className="button button--primary" href={asset(site.resume)} download>
              Download resume <span aria-hidden="true">↓</span>
            </a>
            <Link className="button" href="/contact/">
              Contact <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <aside className="about-facts">
          <div className="fact">
            <span className="eyebrow">Based in</span>
            <p>{site.location}</p>
          </div>
          <div className="fact">
            <span className="eyebrow">Currently</span>
            <p>{resume.education.degree}</p>
            <p className="muted">
              {resume.education.school} · {resume.education.dates}
            </p>
          </div>
          <div className="fact">
            <span className="eyebrow">Focus</span>
            <p>Real-time rendering, path tracing, shaders, graphics tooling.</p>
          </div>
          <div className="fact">
            <span className="eyebrow">Availability</span>
            <p>{site.availability}.</p>
          </div>
        </aside>
      </div>

      <section className="wrap section-block" id="experience">
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Research, teams, and teaching.</h2>
        </div>
        <div className="timeline">
          {resume.experience.map((entry) => (
            <article className="timeline-entry" key={entry.title}>
              <div className="timeline-date mono">{entry.dates}</div>
              <div className="timeline-content">
                <h3>{entry.title}</h3>
                {entry.subtitle ? (
                  <p className="timeline-subtitle">{entry.subtitle}</p>
                ) : null}
                <ul className="bullets">
                  {entry.bullets?.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {entry.tech ? (
                  <ul className="tech-list" aria-label="Technologies">
                    {entry.tech.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section-block">
        <div className="about-two-col">
          <div>
            <p className="eyebrow">Education</p>
            <h2>{resume.education.school}</h2>
            <p className="lead-small">{resume.education.degree}</p>
            <p className="muted">
              {resume.education.dates} · {resume.education.gpa}
            </p>
            <div className="coursework">
              {resume.coursework.map((course) => (
                <span className="tag" key={course}>
                  {course}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">Positions</p>
            <ul className="positions-list">
              {resume.positions.map((position) => (
                <li key={`${position.role}-${position.org}`}>
                  <span>
                    <strong>{position.role}</strong>
                    <small>{position.org}</small>
                  </span>
                  <span className="mono">{position.dates}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap section-block">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>The tools in rotation.</h2>
        </div>
        <dl className="skills-grid">
          {resume.skills.map((skill) => (
            <div className="skill-group" key={skill.label}>
              <dt className="eyebrow">{skill.label}</dt>
              <dd>
                <ul className="tech-list">
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap section-block about-two-col">
        <div>
          <p className="eyebrow">Awards</p>
          <ul className="simple-list">
            {resume.awards.map((award) => (
              <li key={award}>{award}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Off screen</p>
          <ul className="simple-list">
            {resume.interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section-block">
        <div className="section-heading">
          <p className="eyebrow">Certificates</p>
          <h2>Coursework outside the classroom.</h2>
        </div>
        <ul className="simple-list">
          <li>
            <a
              href={asset("/certificates/ue5-course-certificate.pdf")}
              target="_blank"
              rel="noreferrer"
            >
              Unreal Engine 5 course — certificate of completion{" "}
              <span aria-hidden="true">↗</span>
            </a>
            <p className="muted">Summer 2025 (May–July). Covered UE5 fundamentals, Blueprints, and C++ programming for game development.</p>
          </li>
        </ul>
      </section>

      <section className="wrap about-cta">
        <div>
          <p className="eyebrow">Next</p>
          <h2>Have a rendering problem, a role, or a strange idea?</h2>
        </div>
        <Link className="button button--primary" href="/contact/">
          Start a conversation <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
