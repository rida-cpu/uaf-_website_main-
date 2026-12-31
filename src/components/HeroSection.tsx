'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LATEST_NEWS } from './CampusEventsSection';

const HERO_BG_SLIDES = LATEST_NEWS.filter((story) => story.image.startsWith('/banners/')).sort((a, b) => {
  const dateA = a.date ? new Date(a.date).getTime() : 0;
  const dateB = b.date ? new Date(b.date).getTime() : 0;
  return dateB - dateA;
});

const SLIDE_INTERVAL_MS = 9000;
const SLIDE_TRANSITION_MS = 1100;
const TRACK_SLIDES = [
  HERO_BG_SLIDES[HERO_BG_SLIDES.length - 1],
  ...HERO_BG_SLIDES,
  HERO_BG_SLIDES[0],
];

export function HeroSection() {
  const [activeBgSlide, setActiveBgSlide] = useState(0);
  const [trackPosition, setTrackPosition] = useState(1);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [paused, setPaused] = useState(false);
  const animating = useRef(false);
  const isArtworkBanner = HERO_BG_SLIDES[activeBgSlide]?.image.startsWith('/banners/');

  const moveSlide = useCallback((direction: -1 | 1) => {
    if (animating.current || HERO_BG_SLIDES.length < 2) return;
    animating.current = true;
    setActiveBgSlide((current) => (current + direction + HERO_BG_SLIDES.length) % HERO_BG_SLIDES.length);
    setTrackPosition((position) => position + direction);
  }, []);

  const goToSlide = useCallback((targetIndex: number) => {
    if (animating.current || targetIndex === activeBgSlide) return;
    animating.current = true;
    const distance = targetIndex - activeBgSlide;
    setActiveBgSlide(targetIndex);
    setTrackPosition((position) => position + distance);
  }, [activeBgSlide]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => moveSlide(1), SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [moveSlide, paused]);

  const handleTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;

    if (trackPosition === 0 || trackPosition === HERO_BG_SLIDES.length + 1) {
      const wrappedPosition = trackPosition === 0 ? HERO_BG_SLIDES.length : 1;
      setTransitionEnabled(false);
      setTrackPosition(wrappedPosition);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
          animating.current = false;
        });
      });
      return;
    }

    animating.current = false;
  };

  return (
    <section
      id="home"
      tabIndex={0}
      aria-label="Featured UAF events and announcements"
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          moveSlide(1);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          moveSlide(-1);
        }
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      className="relative aspect-[16/8] min-h-[220px] sm:min-h-[320px] lg:min-h-[420px] bg-[#071b2d] text-white flex flex-col justify-center overflow-hidden w-full max-w-full focus-visible:outline-none"
    >
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#071b2d]">
        <div
          className={`flex h-full w-full ${transitionEnabled ? 'transition-transform ease-in-out' : ''}`}
          style={{
            transform: `translate3d(-${trackPosition * 100}%, 0, 0)`,
            transitionDuration: transitionEnabled ? `${SLIDE_TRANSITION_MS}ms` : '0ms',
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {TRACK_SLIDES.map((slide, trackIndex) => {
            const isClone = trackIndex === 0 || trackIndex === TRACK_SLIDES.length - 1;
            const slideIndex = (trackIndex - 1 + HERO_BG_SLIDES.length) % HERO_BG_SLIDES.length;
            const isActive = !isClone && slideIndex === activeBgSlide;
            return (
              <a
                key={`${slide.id}-${trackIndex}`}
                href={`/?page=news-detail&id=${slide.id.replace('news-', '')}`}
                aria-label={`Read event update: ${slide.title}`}
                aria-hidden={!isActive}
                tabIndex={isActive ? 0 : -1}
                className="relative block h-full min-w-full flex-[0_0_100%] overflow-hidden"
              >
                <img
                  src={slide.image}
                  alt=""
                  aria-hidden="true"
                  loading={trackIndex === 1 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="absolute inset-0 h-full w-full bg-[#071b2d] object-cover object-center"
                />
                {!slide.image.startsWith('/banners/') && <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(7,27,45,0.48) 0%, rgba(7,27,45,0.32) 48%, rgba(7,27,45,0.08) 100%), linear-gradient(0deg, rgba(7,27,45,0.18), transparent 55%)',
                  }}
                />}
              </a>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-5 right-4 z-20 flex items-center gap-2 rounded-full border border-white/20 bg-[#071b2d]/55 px-2 py-1.5 backdrop-blur-md sm:right-8 lg:right-12">
        <button
          type="button"
          onClick={() => moveSlide(-1)}
          aria-label="Show previous event banner"
          className="grid h-8 w-8 place-items-center rounded-full text-white/90 transition hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-1.5 px-0.5" role="group" aria-label="Choose banner">
          {HERO_BG_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Show banner ${index + 1}: ${slide.title}`}
              aria-current={activeBgSlide === index ? 'true' : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${activeBgSlide === index ? 'w-6 bg-[#e8a62a]' : 'w-2.5 bg-white/65 hover:bg-white'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => moveSlide(1)}
          aria-label="Show next event banner"
          className="grid h-8 w-8 place-items-center rounded-full text-white/90 transition hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <span className="sr-only" aria-live="polite">
          Banner {activeBgSlide + 1} of {HERO_BG_SLIDES.length}
        </span>
      </div>

      {!isArtworkBanner && <div className="pointer-events-none relative z-10 mx-0 flex w-full flex-1 -translate-y-5 flex-col justify-center px-4 py-9 sm:-translate-y-7 sm:px-8 sm:py-11 lg:px-16 lg:py-14">
        <div className="max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-black/40 px-4 py-2 text-xs font-semibold text-white/95 shadow-md backdrop-blur-md sm:text-sm">
            <i className="fa-solid fa-leaf text-sm text-[#e8a62a]"></i>
            <span>
              {HERO_BG_SLIDES[activeBgSlide].category}
              {HERO_BG_SLIDES[activeBgSlide].date ? ` • ${HERO_BG_SLIDES[activeBgSlide].date}` : ''}
            </span>
          </div>

          <h1 className="font-serif-heading text-xl font-bold leading-[1.2] tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.82)] sm:text-2xl lg:text-[34px]">
            {HERO_BG_SLIDES[activeBgSlide].title}
          </h1>

          <p className="max-w-xl text-sm font-medium leading-relaxed text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.82)] sm:text-[15px]">
            {HERO_BG_SLIDES[activeBgSlide].description}
          </p>

          <div className="pointer-events-auto flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#admissions"
              className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded border border-white/50 bg-transparent px-6 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#102a43]"
            >
              <span>Discover Admissions</span>
            </a>
          </div>
        </div>
      </div>}
    </section>
  );
}
