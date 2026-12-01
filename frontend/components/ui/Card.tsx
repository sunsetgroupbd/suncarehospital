// components/ui/Card.tsx
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
}: CardProps) {
  const hasPadding = /(^|\s)p[xytbrl]?-/.test(className);

  return (
    <div
      className={[
        "bg-white rounded-2xl border border-surface-200 shadow-subtle",
        !hasPadding && "p-6",
        hover &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-green-200 hover:shadow-elevated",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
