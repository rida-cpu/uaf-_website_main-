const FACULTY_SECTION_PAGES = new Set([
  'microbiology-institute',
  'business-management-sciences',
  'agricultural-resource-economics',
  'agricultural-extension',
  'food-science-institute',
  'soil-environmental-sciences',
  'horticultural-sciences',
  'pharmacy-department',
  'physiology-pharmacology',
]);

export function isFacultySectionPage(page: string) {
  return FACULTY_SECTION_PAGES.has(page);
}

export function sectionPagePath(page: string, section: string) {
  return section === 'overview' ? `/${page}` : `/${page}/${encodeURIComponent(section)}`;
}

export function getPageSection(page: string, fallback = 'overview') {
  if (typeof window === 'undefined') return fallback;
  const path = decodeURIComponent(window.location.pathname).replace(/\/+$/g, '');
  const prefix = `/${page}/`;
  if (path.startsWith(prefix)) return path.slice(prefix.length).split('/')[0] || fallback;
  return new URLSearchParams(window.location.search).get('section') || fallback;
}
