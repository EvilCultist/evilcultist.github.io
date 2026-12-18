import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found wrap">
      <p className="eyebrow">404 / Missing ray</p>
      <h1>This one missed the scene.</h1>
      <p>
        The page you were looking for is not here. It may have moved, or the
        path never made it into the acceleration structure.
      </p>
      <div className="button-row">
        <Link className="button button--primary" href="/">
          Back home
        </Link>
        <Link className="button" href="/projects/">
          Browse projects
        </Link>
      </div>
    </div>
  );
}
