import Image from "next/image";

type ResearchFolioProps = {
  eyebrow?: string;
  title: string;
  body: string;
  alt: string;
};

/**
 * The Research page's proof sheet. Its leaf transforms are driven by the
 * shared GSAP ScrollTrigger engine in SCMotion via data-sc-folio attributes
 * so there is only one scroll system in the tree and no CSS variable
 * inheritance recalculation on parent containers.
 */
export function ResearchFolio({
  eyebrow,
  title,
  body,
  alt,
}: ResearchFolioProps) {
  return (
    <section
      className="research-folio section"
      data-sc-act="flow"
      data-sc-folio
      aria-labelledby="publication-title"
    >
      <div className="shell research-folio__grid">
        <figure className="research-folio__figure" data-sc-in>
          <div className="research-folio__paper">
            <span
              className="research-folio__leaf research-folio__leaf--left"
              data-sc-folio-leaf="left"
              aria-hidden="true"
            />
            <Image
              src="/images/editorial/research-publication-coming-soon.jpg"
              alt={alt}
              width={1376}
              height={768}
              sizes="(min-width: 1024px) 34rem, 88vw"
              className="research-folio__image"
            />
            <span
              className="research-folio__leaf research-folio__leaf--right"
              data-sc-folio-leaf="right"
              aria-hidden="true"
            />
          </div>
        </figure>
        <div className="research-folio__copy" data-sc-in>
          {eyebrow ? <p className="eyebrow eyebrow--ink">{eyebrow}</p> : null}
          <h2 id="publication-title" className="h-section mt-3 max-w-[18ch]">
            {title}
          </h2>
          <p className="measure mt-6 text-soft">{body}</p>
        </div>
      </div>
    </section>
  );
}
