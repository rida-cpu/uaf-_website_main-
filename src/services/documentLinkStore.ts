'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'uaf_managed_document_links_v1';
const EVENT_NAME = 'uaf_managed_documents_changed';

export interface ManagedDocumentLink {
  id: string;
  label: string;
  sourceUrl: string;
  targetUrl: string;
  category: string;
  custom?: boolean;
}

function readDocuments(): ManagedDocumentLink[] {
  if (typeof window === 'undefined') return [];
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(value) ? value.filter((item) => item && typeof item.id === 'string') : [];
  } catch { return []; }
}

function writeDocuments(documents: ManagedDocumentLink[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
  window.dispatchEvent(new CustomEvent(EVENT_NAME));
}

export function documentLinkId(sourceUrl: string) {
  return `link-${encodeURIComponent(sourceUrl)}`;
}

export function rememberDocumentLink(sourceUrl: string, label: string) {
  const documents = readDocuments();
  if (documents.some((item) => !item.custom && item.sourceUrl === sourceUrl)) return;
  writeDocuments([...documents, {
    id: documentLinkId(sourceUrl), label: label.trim() || 'Document', sourceUrl,
    targetUrl: sourceUrl, category: 'Website documents'
  }]);
}

export function getDocumentTarget(sourceUrl: string) {
  return readDocuments().find((item) => !item.custom && item.sourceUrl === sourceUrl)?.targetUrl || sourceUrl;
}

export function saveDocumentTarget(id: string, targetUrl: string) {
  writeDocuments(readDocuments().map((item) => item.id === id ? { ...item, targetUrl: targetUrl.trim() || item.sourceUrl } : item));
}

export function addManagedDownload(document: Omit<ManagedDocumentLink, 'id' | 'custom' | 'sourceUrl'>) {
  const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  writeDocuments([...readDocuments(), { ...document, id, sourceUrl: document.targetUrl, custom: true }]);
}

export function deleteManagedDocument(id: string) {
  writeDocuments(readDocuments().filter((item) => item.id !== id));
}

export function useManagedDocuments() {
  const [documents, setDocuments] = useState<ManagedDocumentLink[]>([]);
  useEffect(() => {
    const sync = () => setDocuments(readDocuments());
    sync();
    window.addEventListener(EVENT_NAME, sync);
    return () => window.removeEventListener(EVENT_NAME, sync);
  }, []);
  return documents;
}

export function installDocumentLinkSync() {
  const isDocument = (url: URL) => /\.(pdf|docx?|docm|xlsx?|xlsm|pptx?|pptm|csv|zip|rar|7z|txt|rtf|odt|ods|odp|epub|jpe?g|jfif|png|gif|bmp|webp|tiff?)$/i.test(decodeURIComponent(url.pathname));
  const sync = () => {
    document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((anchor) => {
      const rawHref = anchor.dataset.uafDocumentSource || anchor.getAttribute('href');
      if (!rawHref || /^(#|mailto:|tel:|javascript:)/i.test(rawHref)) return;
      let sourceUrl: URL;
      try { sourceUrl = new URL(rawHref, window.location.href); } catch { return; }
      if (!isDocument(sourceUrl)) return;
      const source = anchor.dataset.uafDocumentSource || sourceUrl.href;
      anchor.dataset.uafDocumentSource = source;
      rememberDocumentLink(source, anchor.textContent || anchor.getAttribute('aria-label') || 'Document');
      const target = getDocumentTarget(source);
      if (anchor.href !== target) anchor.href = target;
    });
  };
  sync();
  const observer = new MutationObserver(sync);
  observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] });
  window.addEventListener(EVENT_NAME, sync);
  return () => { observer.disconnect(); window.removeEventListener(EVENT_NAME, sync); };
}
