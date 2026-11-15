import React, { useId } from 'react';

// Lightweight, dependency-free charts for the dashboards' score trends.
// Both components render a smooth SVG curve scaled to 0-100%, so they match
// the existing slate/emerald card styling without pulling in a chart library.

const TONES = {
  emerald: { stroke: '#059669', from: '#34d399', to: '#ecfdf5', dot: 'bg-emerald-500' },
  blue: { stroke: '#2563eb', from: '#60a5fa', to: '#eff6ff', dot: 'bg-blue-600' },
  amber: { stroke: '#d97706', from: '#fbbf24', to: '#fffbeb', dot: 'bg-amber-500' },
  red: { stroke: '#dc2626', from: '#f87171', to: '#fef2f2', dot: 'bg-red-500' },
  slate: { stroke: '#64748b', from: '#cbd5e1', to: '#f8fafc', dot: 'bg-slate-500' }
};

const clamp = (value) => Math.max(0, Math.min(100, Number(value) || 0));

function toPoints(values) {
  const n = values.length;
  return values.map((value, index) => ({
    x: n === 1 ? 50 : 2 + (index * 96) / (n - 1),
    y: 100 - clamp(value)
  }));
}

function smoothPath(points) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  const tension = 0.16;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) * tension;
    const c1y = p1.y + (p2.y - p0.y) * tension;
    const c2x = p2.x - (p3.x - p1.x) * tension;
    const c2y = p2.y - (p3.y - p1.y) * tension;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

export function TrendAreaChart({
  values = [],
  height = 168,
  tone = 'emerald',
  startLabel = '',
  endLabel = '',
  emptyLabel = 'No attempts yet',
  className = ''
}) {
  const gradientId = `trend-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const palette = TONES[tone] || TONES.emerald;
  const data = values.map((value) => Number(value) || 0);

  if (data.length === 0) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 text-xs font-semibold text-slate-400 ${className}`}
        style={{ height }}
      >
        {emptyLabel}
      </div>
    );
  }

  const points = toPoints(data);
  const line = smoothPath(points);
  const area = `${line} L ${points[points.length - 1].x} 100 L ${points[0].x} 100 Z`;
  const first = points[0];
  const last = points[points.length - 1];

  return (
    <div className={className}>
      <div className="relative" style={{ height }}>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full"
          role="img"
          aria-label="Score trend"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.from} stopOpacity="0.55" />
              <stop offset="100%" stopColor={palette.to} stopOpacity="0.04" />
            </linearGradient>
          </defs>
          {[25, 50, 75].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="#e2e8f0"
              strokeWidth="1"
              strokeDasharray="2 3"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <path d={area} fill={`url(#${gradientId})`} />
          <path
            d={line}
            fill="none"
            stroke={palette.stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <span
          className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-300"
          style={{ left: `${first.x}%`, top: `${first.y}%` }}
          aria-hidden="true"
        />
        <span
          className={`absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white ${palette.dot}`}
          style={{ left: `${last.x}%`, top: `${last.y}%` }}
          aria-hidden="true"
        />
        <span className="pointer-events-none absolute right-0 top-0 -translate-y-1/2 text-[10px] font-bold text-slate-300">100%</span>
        <span className="pointer-events-none absolute bottom-0 right-0 translate-y-1/2 text-[10px] font-bold text-slate-300">0%</span>
      </div>

      {(startLabel || endLabel) && (
        <div className="mt-2 flex justify-between text-[10px] font-semibold text-slate-400">
          <span>{startLabel}</span>
          <span>{endLabel}</span>
        </div>
      )}
    </div>
  );
}

export function Sparkline({ values = [], width = 92, height = 26, tone = 'slate', className = '' }) {
  const data = values.map((value) => Number(value) || 0);
  if (data.length < 2) {
    return <span className={`text-[10px] font-bold text-slate-300 ${className}`}>—</span>;
  }

  const palette = TONES[tone] || TONES.slate;
  const line = smoothPath(toPoints(data));

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      width={width}
      height={height}
      className={className}
      aria-hidden="true"
    >
      <path
        d={line}
        fill="none"
        stroke={palette.stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
