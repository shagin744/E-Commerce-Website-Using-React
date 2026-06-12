import { useState, useEffect, useCallback } from "react";

const SLIDES = [
  {
    id: 1,
    title: "Summer Sale is Live",
    subtitle: "Up to 70% Off",
    bg: "bg-gradient-to-r from-indigo-500 to-purple-600",
    accent: "text-yellow-300",
  },
  {
    id: 2,
    title: "New Electronics Arrived",
    subtitle: "Shop the latest gadgets",
    bg: "bg-gradient-to-r from-slate-900 to-slate-700",
    accent: "text-emerald-300",
  },
  {
    id: 3,
    title: "Jewelry Collection",
    subtitle: "Shine bright this season",
    bg: "bg-gradient-to-r from-amber-500 to-orange-600",
    accent: "text-white",
  },
];

export default function BannerCarousel() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const t = setInterval(next, 3500);
    return () => clearInterval(t);
  }, [isPaused, next]);

  const slide = SLIDES[index];

  return (
    <div
      className="relative overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-auto lg:max-w-7xl mt-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={`relative h-56 sm:h-72 md:h-80 rounded-3xl ${slide.bg} transition-colors duration-700`}>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          <div className="max-w-xl">
            <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${slide.accent}`}>{slide.subtitle}</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">{slide.title}</h2>
            <button className="mt-6 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-colors">
              Shop Now
            </button>
          </div>
          <div className="hidden md:block text-8xl opacity-90 drop-shadow-2xl select-none" aria-hidden>
            {index === 0 ? "🎉" : index === 1 ? "📱" : "💎"}
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 right-4 flex items-center gap-2 z-20">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-white" : "w-2.5 bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
}
