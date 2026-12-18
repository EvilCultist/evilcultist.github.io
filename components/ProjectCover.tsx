import type { ProjectCover as ProjectCoverType } from "@/data/projects";
import { asset } from "@/lib/paths";

type ProjectCoverProps = {
  cover: ProjectCoverType;
  priority?: boolean;
  className?: string;
};

export function ProjectCover({
  cover,
  priority = false,
  className = "",
}: ProjectCoverProps) {
  if (cover.type === "image") {
    return (
      <img
        className={`cover-image ${className}`.trim()}
        src={asset(cover.src)}
        alt={cover.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
    );
  }

  if (cover.variant === "vector") {
    return (
      <div
        className={`generated-cover generated-cover--vector ${className}`.trim()}
        role="img"
        aria-label="Abstract semantic vector index graphic"
      >
        <div className="gen-grid" aria-hidden="true" />
        <div className="gen-vector-rings" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="gen-cover-content">
          <span className="gen-kicker">semantic index</span>
          <strong>{cover.label ?? "1024-d"}</strong>
          <span className="gen-caption">cosine distance / vector search</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`generated-cover generated-cover--bits ${className}`.trim()}
      role="img"
      aria-label="Abstract RV32I instruction encoding graphic"
    >
      <div className="gen-bits" aria-hidden="true">
        {[
          "0000000 00000 00000 000 00000 0110011",
          "000000000010 00001 000 00001 0010011",
          "0000000 00001 00010 010 00000 0100011",
          "000000000000 00001 000 00010 1100011",
          "11111111111 00000 00000 1101111",
        ].map((row) => (
          <span key={row}>{row}</span>
        ))}
      </div>
      <div className="gen-cover-content">
        <span className="gen-kicker">instruction encoding</span>
        <strong>{cover.label ?? "RV32I"}</strong>
        <span className="gen-caption">R / I / S / B / J formats</span>
      </div>
    </div>
  );
}
