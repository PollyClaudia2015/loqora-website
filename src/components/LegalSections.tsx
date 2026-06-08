import { Fragment } from "react";

type Section = {
  h2: string;
  body?: string;
  bodyHtml?: string;
};

export function LegalSections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s, i) => (
        <Fragment key={i}>
          <h2 className="text-xl font-semibold text-foreground pt-4">{s.h2}</h2>
          {s.bodyHtml ? (
            <p dangerouslySetInnerHTML={{ __html: s.bodyHtml }} />
          ) : (
            <p>{s.body}</p>
          )}
        </Fragment>
      ))}
    </>
  );
}
