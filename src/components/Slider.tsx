import { useState, useRef, useEffect } from "react";

interface SliderProps {
  min: number;
  max: number;
  defaultValue?: [number, number];
  value?: [number, number];
  onChange?: (range: [number, number]) => void;
  formatLabel?: (value: number) => string;
  prefix?: string;
  suffix?: string;
  step?: number;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), max);
}

export default function Slider({
  min,
  max,
  defaultValue,
  value,
  onChange,
  formatLabel,
  prefix = "₹",
  step = 1,
}: SliderProps) {
  const internalDefault = value ?? defaultValue ?? [min, max];
  const [currentRange, setCurrentRange] = useState<[number, number]>([internalDefault[0], internalDefault[1]]);
  const activeRange = value ?? currentRange;

  const trackRef = useRef<HTMLDivElement>(null);

  const toPercent = (v: number) => ((v - min) / (max - min)) * 100;

  useEffect(() => {
    if (!value && defaultValue) setCurrentRange(defaultValue);
  }, []);

  const isAtMin = (v: number) => v <= min;
  const   isAtMax = (v: number) => v >= max;

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    thumb: "min" | "max"
  ) => {
    const stepSize = step || (max - min) / 100;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      updateThumb(thumb, -stepSize);
    }
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      updateThumb(thumb, stepSize);
    }
  };

  const updateThumb = (thumb: "min" | "max", delta: number) => {
    let next: [number, number];
    if (thumb === "min") {
      const nextValue = clamp(activeRange[0] + delta, min, activeRange[1] - step);
      next = [nextValue, activeRange[1]];
    } else {
      const nextValue = clamp(activeRange[1] + delta, activeRange[0] + step, max);
      next = [activeRange[0], nextValue];
    }
    setCurrentRange(next);
    if (onChange) onChange(next);
  };

  const labelFor = (v: number) => {
    return formatLabel ? formatLabel(v) : `${prefix}${v.toLocaleString()}`;
  };

  const minPct = toPercent(activeRange[0]);
  const maxPct = toPercent(activeRange[1]);

  return (
    <div className="w-full select-none" role="group" aria-label="Double-handle range slider">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-0.5">Min</span>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 pointer-events-none">
              {prefix}
            </span>
            <input
              type="number"
              min={min}
              max={activeRange[1] - step}
              step={step}
              value={activeRange[0]}
              onChange={(e) => {
                const v = clamp(Number(e.target.value) || min, min, activeRange[1] - step);
                const next: [number, number] = [v, activeRange[1]];
                setCurrentRange(next);
                if (onChange) onChange(next);
              }}
              onKeyDown={(e) => handleKeyDown(e, "min")}
              className="w-24 pl-7 pr-2 py-2 text-sm font-semibold text-gray-900 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-center hover:border-gray-300"
              aria-label="Minimum value"
            />
          </div>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">to</span>
          <div className="h-0.5 w-8 bg-gray-200 rounded-full" />
        </div>

        <div className="flex flex-col items-end">
          <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-0.5">Max</span>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 pointer-events-none">
              {prefix}
            </span>
            <input
              type="number"
              min={activeRange[0] + step}
              max={max}
              step={step}
              value={activeRange[1]}
              onChange={(e) => {
                const v = clamp(Number(e.target.value) || max, activeRange[0] + step, max);
                const next: [number, number] = [activeRange[0], v];
                setCurrentRange(next);
                if (onChange) onChange(next);
              }}
              onKeyDown={(e) => handleKeyDown(e, "max")}
              className="w-24 pl-7 pr-2 py-2 text-sm font-semibold text-gray-900 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-center hover:border-gray-300"
              aria-label="Maximum value"
            />
          </div>
        </div>
      </div>

      <div ref={trackRef} className="relative h-2 bg-gray-200 rounded-full cursor-pointer">
        <div
          className="absolute h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
          style={{ left: `${minPct}%`, width: `${maxPct - minPct}%` }}
          aria-hidden="true"
        />

        {!isAtMin && (
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 group"
            style={{ left: `${minPct}%` }}
          >
            <div className="hidden group-hover:block absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-lg whitespace-nowrap z-20 shadow-xl">
              {labelFor(activeRange[0])}
              <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-5 border-transparent border-t-gray-900" />
            </div>
            <div className="w-5 h-5 bg-white border-[3px] border-indigo-600 rounded-full shadow-lg cursor-grab active:cursor-grabbing z-10 relative" />
          </div>
        )}

        {!isAtMax && (
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 group"
            style={{ left: `${maxPct}%` }}
          >
            <div className="hidden group-hover:block absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-lg whitespace-nowrap z-20 shadow-xl">
              {labelFor(activeRange[1])}
              <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-5 border-transparent border-t-gray-900" />
            </div>
            <div className="w-5 h-5 bg-white border-[3px] border-indigo-600 rounded-full shadow-lg cursor-grab active:cursor-grabbing z-10 relative" />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-2">
        <span className="text-xs font-medium text-gray-400">{labelFor(min)}</span>
        <span
          className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full"
          aria-live="polite"
        >
          {labelFor(activeRange[0])} – {labelFor(activeRange[1])}
        </span>
        <span className="text-xs font-medium text-gray-400">{labelFor(max)}</span>
      </div>
    </div>
  );
}
