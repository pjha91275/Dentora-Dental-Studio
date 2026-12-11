interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignmentClasses =
    align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-2xl ${alignmentClasses}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1677FF]">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-2.5 text-2xl font-bold tracking-tight text-[#111827] sm:text-4xl"
      >
        {title}
      </h2>
      <p className="mt-3.5 text-base leading-relaxed text-[#64748B]">
        {description}
      </p>
    </div>
  );
}
