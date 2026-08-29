import { useEffect, useState } from 'react';

/** Animated horizontal progress bar. */
export function ProgressBar({
  value,
  className = '',
  colorClass = 'bg-brand-400',
  trackClass = 'bg-ink-700/60',
  height = 'h-2',
}: {
  value: number;
  className?: string;
  colorClass?: string;
  trackClass?: string;
  height?: string;
}) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(value), 80);
    return () => clearTimeout(t);
  }, [value]);
  return (
    <div className={`relative w-full overflow-hidden rounded-full ${trackClass} ${height} ${className}`}>
      <div
        className={`absolute inset-y-0 left-0 rounded-full ${colorClass} transition-[width] duration-700 ease-out`}
        style={{ width: `${w}%` }}
      />
    </div>
  );
}
