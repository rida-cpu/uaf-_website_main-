'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, CalendarDays, Check, ChevronLeft, ChevronRight, Image as ImageIcon, Share2, X } from 'lucide-react';
import { LATEST_NEWS } from './CampusEventsSection';

interface NewsDetailPageProps { storyId: string; title?: string; date?: string; summary?: string; }

function formatDate(date: string) {
  if (!date) return '';
  const parsed = new Date(date + 'T00:00:00');
  return Number.isNaN(parsed.getTime()) ? '' : new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(parsed);
}

function StoryImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) return <div role="img" aria-label={alt} className={'flex items-center justify-center bg-gradient-to-br from-[#071b2d] to-[#163887] text-[#e8a62a] ' + className}><ImageIcon className="h-9 w-9" /></div>;
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}

export const NewsDetailPage: React.FC<NewsDetailPageProps> = ({ storyId, title = '', date = '', summary = '' }) => {
  const homeStory = LATEST_NEWS.find((item) => item.id === 'news-' + storyId);
  const story = homeStory || (title ? {
    id: 'news-' + storyId, title, date: formatDate(date), category: 'News and Events',
    image: '/uaf_facade_no_road.jpg', description: summary
  } : undefined);
  const backHref = homeStory ? '/#latest-events' : '/?page=news-and-events';
  const [paragraphs, setParagraphs] = useState<string[]>(homeStory?.details || []);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [shareStatus, setShareStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const images = useMemo(() => homeStory?.image ? [homeStory.image] : [], [homeStory]);

  useEffect(() => {
    setParagraphs(homeStory?.details || []);
    setGalleryOpen(false);
    setActiveImage(0);
    setShareStatus('');
    window.scrollTo({ top: 0 });
    if (homeStory?.details?.length || !/^\d+$/.test(storyId)) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    fetch('/api/news-events/' + encodeURIComponent(storyId), { cache: 'no-store', signal: controller.signal })
      .then(async (response) => { if (!response.ok) throw new Error('Story unavailable'); return response.json(); })
      .then((data) => { if (!controller.signal.aborted && Array.isArray(data.paragraphs)) setParagraphs(data.paragraphs.filter((p: unknown) => typeof p === 'string' && !/[©]|all rights reserved/i.test(p))); })
      .catch(() => {})
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [storyId, homeStory]);

  useEffect(() => {
    if (!galleryOpen || !images.length) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setGalleryOpen(false);
      if (event.key === 'ArrowRight') setActiveImage((i) => (i + 1) % images.length);
      if (event.key === 'ArrowLeft') setActiveImage((i) => (i - 1 + images.length) % images.length);
      if (event.key === 'Tab') {
        const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-news-lightbox] button'));
        if (!buttons.length) return;
        if (event.shiftKey && document.activeElement === buttons[0]) { event.preventDefault(); buttons[buttons.length - 1].focus(); }
        else if (!event.shiftKey && document.activeElement === buttons[buttons.length - 1]) { event.preventDefault(); buttons[0].focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
      openerRef.current?.focus();
    };
  }, [galleryOpen, images.length]);

  useEffect(() => {
    if (!shareStatus) return;
    const timer = window.setTimeout(() => setShareStatus(''), 2500);
    return () => window.clearTimeout(timer);
  }, [shareStatus]);

  const openGallery = (index: number, trigger: HTMLElement) => {
    openerRef.current = trigger;
    setActiveImage(index);
    setGalleryOpen(true);
  };
  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus('Link copied');
    } catch {
      setShareStatus('Unable to copy link');
    }
  };

  if (!story) return <main className="min-h-[60vh] bg-[#f8f9fa] px-4 py-24 text-center">
    <h1 className="text-3xl font-bold text-[#163887]">Story not found</h1>
    <a href="/?page=news-and-events" className="mt-6 inline-flex items-center gap-2 font-bold text-[#163887]"><ArrowLeft className="h-4 w-4" /> Back to news and events</a>
  </main>;

  return <main className="min-h-screen w-full overflow-x-clip bg-[#f8f9fa] text-stone-900">
    <div className="mx-auto w-full max-w-[1400px] space-y-10 px-4 py-5 sm:space-y-12 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        {images.length ? <button type="button" onClick={(event) => openGallery(0, event.currentTarget)} aria-label={'View photo for ' + story.title}
          className="group mx-auto block aspect-[16/10] max-h-[420px] w-full max-w-5xl overflow-hidden bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#163887] sm:aspect-[16/8] lg:aspect-[21/9]">
          <StoryImage src={story.image} alt={story.title} className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.01] motion-reduce:transition-none" />
        </button> : <div className="aspect-[21/7] max-h-[360px] min-h-[150px] overflow-hidden bg-stone-100">
          <StoryImage src={story.image} alt="UAF campus" className="h-full w-full object-cover" />
        </div>}

        <div className="space-y-6 px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
          <header className="space-y-3 border-b border-stone-200 pb-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-stone-500 sm:text-[13px]">
              <span className="font-semibold text-[#163887]">{story.category}</span>
              {story.date && <><span aria-hidden="true" className="text-stone-300">·</span><span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-[#163887]" />{story.date}</span></>}
            </div>
            <h1 className="text-balance font-serif-heading text-lg font-bold leading-snug tracking-tight text-[#071b2d] sm:text-xl md:text-[26px]">{story.title}</h1>
          </header>
          <div className="space-y-4 text-justify [text-align-last:left] [overflow-wrap:anywhere] text-[15px] leading-[1.8] text-stone-700 sm:text-base" aria-busy={loading}>
            {(paragraphs.length ? paragraphs : [story.description]).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-5">
            <a href={backHref} className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#163887] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#071b2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163887] focus-visible:ring-offset-2 sm:text-sm">
              <ArrowLeft className="h-4 w-4 text-[#e8a62a]" /> Back to all news
            </a>
            <button type="button" onClick={share} className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163887] focus-visible:ring-offset-2 sm:text-sm">
              {shareStatus === 'Link copied' ? <Check className="h-4 w-4 text-[#163887]" /> : <Share2 className="h-4 w-4" />}
              <span aria-live="polite">{shareStatus || 'Share story'}</span>
            </button>
          </div>
        </div>
      </article>

      {!!images.length && <section aria-labelledby="news-photos-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3">
          <h2 id="news-photos-heading" className="font-serif-heading text-lg font-bold text-[#071b2d] sm:text-xl">Story Photos</h2>
          <span className="text-xs font-medium text-stone-500 sm:text-[13px]">{images.length} {images.length === 1 ? 'image' : 'images'}</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-6 lg:gap-4">
          {images.map((src, index) => <button key={src} type="button" onClick={(event) => openGallery(index, event.currentTarget)} aria-label={'View photo ' + (index + 1)}
            className="group aspect-[4/3] overflow-hidden rounded-lg border border-stone-200 bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163887] focus-visible:ring-offset-2">
            <StoryImage src={src} alt={story.title + ' photo ' + (index + 1)} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
          </button>)}
        </div>
      </section>}
    </div>

    {galleryOpen && images.length > 0 && <div data-news-lightbox role="dialog" aria-modal="true" aria-label="Story photo gallery" onClick={() => setGalleryOpen(false)}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#071b2d]" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-black/40 px-4 py-3 sm:px-6 sm:py-4">
          <div className="min-w-0"><h3 className="truncate text-sm font-semibold text-white sm:text-base">{story.title}</h3><p className="text-xs text-stone-300">{activeImage + 1} / {images.length}</p></div>
          <button ref={closeRef} type="button" onClick={() => setGalleryOpen(false)} aria-label="Close gallery" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-[#e8a62a]"><X className="h-5 w-5" /></button>
        </div>
        <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-black p-2 sm:min-h-[420px] sm:p-5"
          onTouchStart={(event) => { touchX.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchX.current !== null && images.length > 1) {
              const delta = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
              if (Math.abs(delta) > 45) setActiveImage((i) => (i + (delta < 0 ? 1 : -1) + images.length) % images.length);
            }
            touchX.current = null;
          }}>
          <StoryImage key={images[activeImage]} src={images[activeImage]} alt={story.title} className="max-h-[62vh] max-w-full rounded-lg object-contain" />
          {images.length > 1 && <>
            <button type="button" aria-label="Previous photo" onClick={() => setActiveImage((i) => (i - 1 + images.length) % images.length)} className="absolute left-3 top-1/2 rounded-full bg-black/70 p-3 text-white"><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" aria-label="Next photo" onClick={() => setActiveImage((i) => (i + 1) % images.length)} className="absolute right-3 top-1/2 rounded-full bg-black/70 p-3 text-white"><ChevronRight className="h-5 w-5" /></button>
          </>}
        </div>
        <div className="flex gap-2 overflow-x-auto border-t border-white/10 bg-black/50 p-3 sm:p-4">
          {images.map((src, index) => <button key={src} type="button" onClick={() => setActiveImage(index)} aria-label={'Select photo ' + (index + 1)} aria-pressed={activeImage === index}
            className={'h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 sm:h-14 sm:w-20 ' + (activeImage === index ? 'border-[#e8a62a]' : 'border-white/20 opacity-60')}>
            <StoryImage src={src} alt={'Thumbnail ' + (index + 1)} className="h-full w-full object-cover" />
          </button>)}
        </div>
      </div>
    </div>}
  </main>;
};
