'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 250);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  const goTop = () => window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
  return <button type="button" onClick={goTop} aria-label="Back to top" title="Back to top"
    tabIndex={visible ? 0 : -1} aria-hidden={!visible}
    className={'fixed bottom-6 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#e8a62a] bg-[#163887] text-white shadow-lg transition-[translate,opacity] duration-300 hover:bg-[#071b2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a62a] focus-visible:ring-offset-2 motion-reduce:transition-none sm:right-6 ' +
      (visible ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-20 opacity-0')}>
    <ArrowUp className="h-5 w-5" aria-hidden="true" />
  </button>;
}
