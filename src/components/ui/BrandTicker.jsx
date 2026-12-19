import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { brands } from '../../data/portfolioData';

const BrandTicker = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="py-8 sm:py-12 border-b border-hairline bg-surface-subtle/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6 sm:mb-7 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <p className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-ink-muted">
          Organisations &amp; brands I’ve designed and engineered systems for
        </p>

        <button
          type="button"
          aria-pressed={isPaused}
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-mono text-ink-secondary bg-pill border border-hairline rounded-full hover:bg-pill-hover hover:text-ink transition-colors cursor-pointer"
        >
          {isPaused ? (
            <>
              <Play className="w-3 h-3" aria-hidden="true" />
              <span>Play logo marquee</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3" aria-hidden="true" />
              <span>Pause logo marquee</span>
            </>
          )}
        </button>
      </div>

      <div className="ticker-viewport relative overflow-hidden">
        <div
          className="ticker-track items-center gap-4 sm:gap-6 px-3 sm:px-4"
          data-paused={isPaused ? 'true' : 'false'}
        >
          {[...brands, ...brands].map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              aria-hidden={index >= brands.length ? 'true' : undefined}
              className="shrink-0 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-white border border-black/10 opacity-85 hover:opacity-100 hover:scale-[1.03] transition-all duration-300 shadow-xs"
            >
              <img
                src={brand.logo}
                alt={index >= brands.length ? '' : brand.name}
                style={{ height: brand.height }}
                className="w-auto max-w-[100px] sm:max-w-[115px] object-contain"
              />
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-canvas to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-canvas to-transparent"
        />
      </div>
    </div>
  );
};

export default BrandTicker;
