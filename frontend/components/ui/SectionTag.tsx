// components/ui/SectionTag.tsx
interface SectionTagProps {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}

export default function SectionTag({
  children,
  className = "",
  light = false,
}: SectionTagProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em]",
        light
          ? "bg-white/10 text-white ring-1 ring-white/20"
          : "bg-brand-green-50 text-brand-green-800 ring-1 ring-brand-green-200/70",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
