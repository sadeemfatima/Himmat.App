interface ProgressBarProps {
  label: string;
  percent: number;
  heightClass?: string;
}

export function ProgressBar({
  label,
  percent,
  heightClass = 'h-1.5',
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full rounded-[4px] bg-[#E5E7EB] overflow-hidden ${heightClass}`}
    >
      <div
        className="h-full rounded-[4px] bg-[#0B6B4F] transition-[width] duration-200 ease-out"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
