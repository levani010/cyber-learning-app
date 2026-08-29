import { useEffect, useState } from 'react';

/**
 * Animated circular risk gauge. Smoothly counts to the target value.
 */
export function RiskGauge({ value, label }: { value: number; label: string }) {
  const [display, setDisplay] = useState(0);
  const radius = 70;
  const stroke = 12;
  const circ = 2 * Math.PI * radius;

  useEffect(() => {
    let raf = 0;
    const start = display;
    const startTime = performance.now();
    const duration = 900;
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(start + (value - start) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const offset = circ - (display / 100) * circ;
  const color =
    display >= 60 ? '#ef4444' : display >= 40 ? '#f59e0b' : '#10b981';

  return (
    <div className="relative grid place-items-center">
      <svg width={180} height={180} className="-rotate-90">
        <circle
          cx={90}
          cy={90}
          r={radius}
          fill="none"
          stroke="#16203a"
          strokeWidth={stroke}
        />
        <circle
          cx={90}
          cy={90}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke 0.4s ease' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span
          className="text-4xl font-bold tabular-nums"
          style={{ color }}
        >
          {display}
        </span>
        <span className="mt-0.5 text-xs font-medium text-slate-500">{label}</span>
      </div>
    </div>
  );
}
