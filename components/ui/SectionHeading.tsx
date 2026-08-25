interface SectionHeadingProps {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly description?: string;
}

export function SectionHeading({
  id,
  number,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <span className="section-marker" aria-hidden="true">
        {number}
      </span>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {description ? (
        <p className="section-description">{description}</p>
      ) : null}
    </div>
  );
}
