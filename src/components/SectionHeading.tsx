export default function SectionHeading({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <div className="mb-10 flex items-center gap-4 sm:mb-14">
      <span className="font-mono text-sm text-phosphor-dim sm:text-base">
        {index}
      </span>
      <h2 className="font-display text-glow-strong text-3xl tracking-wide text-phosphor sm:text-4xl">
        {title}
      </h2>
      <span className="h-px flex-1 bg-phosphor-dark" />
    </div>
  );
}
