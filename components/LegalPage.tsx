import PageHead from "./PageHead";
import { LEGAL } from "@/lib/content";

export default function LegalPage({ slug }: { slug: string }) {
  const page = LEGAL[slug];
  return (
    <>
      <PageHead title={page.title} />
      <article className="section">
        <div className="wrap narrow prose">
          {page.blocks.map(([heading, text]) => (
            <section key={text}>
              {heading && <h2>{heading}</h2>}
              <p>{text}</p>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
