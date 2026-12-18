export function ProjectFlow({ steps }: { steps: string[] }) {
  return (
    <ol className="flow" aria-label="Project pipeline">
      {steps.map((step, index) => (
        <li className="flow-step" key={step}>
          <span className="flow-number mono">{String(index + 1).padStart(2, "0")}</span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}
