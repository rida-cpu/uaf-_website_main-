'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { isHiddenGuide } from '../lib/hiddenGuide';
import { PrimitiveRenderer } from '../page-builder/PrimitiveRenderer';
import type { PrimitiveElement } from '../page-builder/elementPrimitives';
import { getSiteLinkDestination, normalizeSiteLinkLabel, withDefaultSiteLink } from '../lib/siteLinkDefaults';

type PublishedFooterData = { elements?: PrimitiveElement[] };

interface PublishedSiteFooterProps {
  data: PublishedFooterData;
  onOpenCalculator?: () => void;
  onOpenAdvisor?: () => void;
}

const withDefaultLinks = (element: PrimitiveElement): PrimitiveElement => {
  const linked = withDefaultSiteLink(element);
  const text = normalizeSiteLinkLabel(linked.text) === 'FACULTIES & PROGRAMS' ? 'Faculty & Staff' : linked.text;
  return {
  ...linked,
  ...(normalizeSiteLinkLabel(linked.text) === 'MERIT CALCULATOR' && linked.type === 'hyperlink'
    ? { fontWeight: '400', richHtml: undefined }
    : {}),
  ...(text !== linked.text ? { text } : {}),
  ...(element.menuItems?.length ? {
    menuItems: element.menuItems.map((item) => ({
      ...item,
      url: getSiteLinkDestination(item.label) || item.url,
      ...(item.children?.length ? { children: item.children.map((child) => ({ ...child, url: getSiteLinkDestination(child.label) || child.url })) } : {}),
    })),
  } : {}),
  };
};

export const PublishedSiteFooter: React.FC<PublishedSiteFooterProps> = ({ data, onOpenCalculator, onOpenAdvisor }) => {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [wide, setWide] = useState(false);
  const elements = data?.elements || [];
  const quickPortals = elements.find(element => normalizeSiteLinkLabel(element.text) === 'QUICK PORTALS');
  const hiddenGuide = quickPortals && elements.find(element =>
    isHiddenGuide(element.text || element.label, element.url) &&
    Math.abs((element.x || 0) - (quickPortals.x || 0)) < 12 &&
    (element.y || 0) > (quickPortals.y || 0)
  );
  const guideGap = hiddenGuide ? Math.max(0, (hiddenGuide.y || 0) - Math.max(
    quickPortals?.y || 0,
    ...elements.filter(element => element.type === 'hyperlink' &&
      Math.abs((element.x || 0) - (hiddenGuide.x || 0)) < 12 &&
      (element.y || 0) < (hiddenGuide.y || 0)).map(element => element.y || 0)
  )) : 0;
  const height = useMemo(() => Math.max(1, ...elements.map(element => (element.y || 0) + (element.height || 100))), [elements]);
  const brandTextBottom = Math.max(0, ...elements
    .filter(element => element.type === 'text' && (element.x || 0) < 350 && (element.y || 0) < 250)
    .map(element => (element.y || 0) + (element.height || 0)));
  const footerBackground = elements.find(element =>
    element.type === 'container' && (element.x || 0) <= 0 && (element.y || 0) <= 0 && (element.width || 0) >= 1000
  )?.style?.bgColor || 'transparent';

  useEffect(() => {
    if (!host) return undefined;
    const resize = () => {
      setScale(Math.min(1, host.clientWidth / 1200));
      setWide(host.clientWidth > 1200);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    return () => observer.disconnect();
  }, [host]);

  return <div ref={setHost} className="w-full overflow-hidden" style={{ backgroundColor: footerBackground }}>
    <div style={{ width: wide ? '100%' : 1200 * scale, height: height * scale, marginInline: 'auto' }}>
      <footer className="relative origin-top-left" style={{ width: wide ? 'calc(100% - 64px)' : 1200, height, marginInline: 'auto', transform: `scale(${scale})` }}>
        {elements.filter((element) => !isHiddenGuide(element.text || element.label, element.url) && element.iconName !== 'ArrowUp' && element.text !== '↑' && element.iconName !== 'Instagram' && normalizeSiteLinkLabel(element.text) !== 'MEET VC SECRETARIAT').map((element, layerIndex) => {
          const linkedElement = withDefaultLinks(element);
          const isSocial = ['YouTube', 'Facebook', 'LinkedIn'].includes(element.iconName || '');
          const closeGuideGap = hiddenGuide && element.type === 'hyperlink' &&
            Math.abs((element.x || 0) - (hiddenGuide.x || 0)) < 12 &&
            (element.y || 0) > (hiddenGuide.y || 0);
          const top = isSocial && brandTextBottom > 0
            ? Math.max(element.y || 0, brandTextBottom + 14)
            : (element.y || 0) - (closeGuideGap ? guideGap : 0);
          return <div key={element.id} style={{ position: 'absolute', left: wide ? `${(element.x || 0) / 12}%` : element.x || 0, top, width: wide ? `${(element.width || 260) / 12}%` : element.width || 260, height: element.height || 80, zIndex: layerIndex }}><PrimitiveRenderer
            el={linkedElement}
            preserveStyleColors
            onHyperlinkClick={(clickedElement, event) => {
              const clickedLabel = normalizeSiteLinkLabel(clickedElement.text);
              if (clickedLabel === 'MERIT CALCULATOR' || clickedLabel === 'ADMISSION MERIT CALCULATOR') {
                event.preventDefault();
                onOpenCalculator?.();
              } else if (clickedLabel === 'ASK UAF GUIDE' || clickedLabel === 'ASK UAF VIRTUAL GUIDE') {
                event.preventDefault();
                onOpenAdvisor?.();
              }
            }}
          /></div>;
        })}
      </footer>
    </div>
  </div>;
};
