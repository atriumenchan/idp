import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap narrow">
        <h1>Page not found</h1>
        <p className="lead">That address is not on this site.</p>
        <Link href="/" className="btn btn--primary gap">
          Back to the home page
        </Link>
      </div>
    </section>
  );
}
