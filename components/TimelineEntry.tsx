import type { Entry } from "@/data/resume";

export function TimelineEntry({ entry }: { entry: Entry }) {
  return (
    <article className="timeline-entry">
      <div className="timeline-date mono">{entry.dates}</div>
      <div className="timeline-content">
        <h3>{entry.title}</h3>
        {entry.subtitle ? <p className="timeline-subtitle">{entry.subtitle}</p> : null}
        {entry.summary ? <p>{entry.summary}</p> : null}
        {entry.bullets ? (
          <ul className="bullets">
            {entry.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        ) : null}
        {entry.tech ? (
          <ul className="tech-list" aria-label="Technologies">
            {entry.tech.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
