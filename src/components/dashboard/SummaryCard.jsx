// ─── Summary Card Component ────────────────────────────────────────────────────

import { useEffect, useRef, useState } from 'react';
import { TrendingUp, TrendingDown }    from 'lucide-react';
import { formatCurrency }              from '../../utils/formatters';

function useCountUp(target, duration = 1200) {
  const [count, setCount] = useState(0);
  const frame = useRef(null);

  useEffect(() => {
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, [target, duration]);

  return count;
}

export default function SummaryCard({
  label,
  value,
  icon,
  accentColor,
  accentBg,
  trend,
  trendLabel,
  trendPositive,
  index = 0,
}) {
  const animated = useCountUp(value, 1000 + index * 100);

  return (
    <div
      className="summary-card anim-fade-in-up"
      style={{
        '--card-accent': accentColor,
        '--card-accent-bg': accentBg,
        animationDelay: `${index * 80}ms`,
      }}
    >
      <div className="summary-card__icon">{icon}</div>
      <p className="summary-card__label">{label}</p>
      <p className="summary-card__value">{formatCurrency(animated)}</p>

      {trend !== undefined && (
        <div className={`summary-card__trend summary-card__trend--${trendPositive ? 'up' : 'down'}`}>
          {trendPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          <span>{Math.abs(trend)}% {trendLabel}</span>
        </div>
      )}
    </div>
  );
}
