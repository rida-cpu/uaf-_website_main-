export function isHiddenGuide(label?: string, url?: string) {
  const text = String(label || '').replace(/<[^>]*>/g, ' ').toLowerCase();
  return /\b(?:ask\s+(?:the\s+)?(?:uaf\s+)?(?:virtual\s+)?guide|uaf\s+(?:virtual\s+)?guide|ask\s+advisor)\b/.test(text) ||
    String(url || '').trim().toLowerCase() === '#advisor';
}
