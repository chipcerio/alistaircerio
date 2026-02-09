interface SectionHeaderProps {
  number: string;
  title: string;
}

export default function SectionHeader({ number, title }: SectionHeaderProps) {
  return (
    <div className="mb-16 flex items-center gap-4 md:mb-20">
      <span className="font-mono text-sm text-accent">{number}</span>
      <div className="h-px w-12 bg-line-light" />
      <span className="text-xs uppercase tracking-[0.3em] text-secondary">
        {title}
      </span>
    </div>
  );
}
