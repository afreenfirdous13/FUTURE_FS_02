import { useEffect, useRef, useState } from 'react';

function AnimatedCounter({ value, duration = 1500 }) {
  const [displayValue, setDisplayValue] = useState(0);
  const startTimeRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const numericValue = typeof value === 'number' ? value : parseInt(value) || 0;

    if (numericValue === 0) {
      setDisplayValue(0);
      return;
    }

    startTimeRef.current = null;

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setDisplayValue(Math.floor(eased * numericValue));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [value, duration]);

  return <span>{displayValue.toLocaleString()}</span>;
}

const colorMap = {
  indigo: {
    border: 'from-indigo-500 to-indigo-400',
    iconBg: 'bg-indigo-500/10',
    iconText: 'text-indigo-400',
  },
  cyan: {
    border: 'from-cyan-500 to-cyan-400',
    iconBg: 'bg-cyan-500/10',
    iconText: 'text-cyan-400',
  },
  emerald: {
    border: 'from-emerald-500 to-emerald-400',
    iconBg: 'bg-emerald-500/10',
    iconText: 'text-emerald-400',
  },
  amber: {
    border: 'from-amber-500 to-amber-400',
    iconBg: 'bg-amber-500/10',
    iconText: 'text-amber-400',
  },
  red: {
    border: 'from-red-500 to-red-400',
    iconBg: 'bg-red-500/10',
    iconText: 'text-red-400',
  },
  purple: {
    border: 'from-purple-500 to-purple-400',
    iconBg: 'bg-purple-500/10',
    iconText: 'text-purple-400',
  },
  blue: {
    border: 'from-blue-500 to-blue-400',
    iconBg: 'bg-blue-500/10',
    iconText: 'text-blue-400',
  },
};

export default function StatCard({ title, value, icon: Icon, trend, trendLabel, color = 'indigo' }) {
  const colors = colorMap[color] || colorMap.indigo;

  return (
    <div className="glass-card-hover p-6 relative overflow-hidden group">
      {/* Gradient left border */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${colors.border} rounded-l-2xl`}></div>

      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <p className="text-3xl font-bold text-slate-50">
            <AnimatedCounter value={value} />
          </p>
          {(trend !== undefined || trendLabel) && (
            <div className="flex items-center gap-1.5">
              {trend !== undefined && (
                <span
                  className={`flex items-center text-xs font-medium ${
                    trend >= 0 ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  <svg
                    className={`w-3 h-3 mr-0.5 ${trend < 0 ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                  </svg>
                  {Math.abs(trend)}%
                </span>
              )}
              {trendLabel && (
                <span className="text-xs text-slate-500">{trendLabel}</span>
              )}
            </div>
          )}
        </div>

        {Icon && (
          <div
            className={`p-3 rounded-xl ${colors.iconBg} transition-transform duration-300 group-hover:scale-110`}
          >
            <Icon className={`w-6 h-6 ${colors.iconText}`} />
          </div>
        )}
      </div>
    </div>
  );
}
