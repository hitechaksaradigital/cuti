interface StatusBadgeProps {
  text: string;
  className?: string;
}

export function StatusBadge({ text, className }: StatusBadgeProps) {
  return (
    <span
      className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${className}`}
    >
      {text}
    </span>
  );
}
