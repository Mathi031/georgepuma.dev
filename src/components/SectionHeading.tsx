type SectionHeadingProps = {
  id: string;
  label: string;
  /** Nota corta alineada a la derecha del H2. */
  aside?: string;
  lead?: string;
};

/** El id lo lleva el H2, que es a quien apunta el aria-labelledby de la sección. */
export function SectionHeading({ id, label, aside, lead }: SectionHeadingProps) {
  return (
    <div className="mb-6 xl:mb-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id={id} className="text-balance font-display text-h2 font-semibold">
          {label}
        </h2>
        {aside ? <p className="text-body-small text-muted">{aside}</p> : null}
      </div>
      {lead ? <p className="mt-4 max-w-[60ch] text-lead-lg text-muted">{lead}</p> : null}
    </div>
  );
}
