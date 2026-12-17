import type { SyntheticEvent } from 'react';

export const FALLBACK_COVER_IMAGE = '/collections/uiux_ai_cover.png';

export const getHostname = (rawUrl?: string, fallback = 'aitoolshelf.ai'): string => {
  if (!rawUrl) return fallback;
  try {
    const withProtocol = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    return new URL(withProtocol).hostname.replace(/^www\./, '') || fallback;
  } catch {
    return fallback;
  }
};

export const faviconUrl = (urlOrDomain?: string, size = 128): string => {
  const host = getHostname(urlOrDomain);
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=${size}`;
};

export const ddgIconUrl = (urlOrDomain?: string): string => {
  const host = getHostname(urlOrDomain);
  return `https://icons.duckduckgo.com/ip3/${encodeURIComponent(host)}.ico`;
};

export const screenshotUrl = (targetUrl: string, width = 1200, height = 675): string => {
  const normalized = /^https?:\/\//i.test(targetUrl) ? targetUrl : `https://${targetUrl}`;
  return `https://image.thum.io/get/width/${width}/crop/${height}/${normalized}`;
};

export const avatarUrl = (seed: string): string =>
  `https://api.dicebear.com/9.x/glass/svg?seed=${encodeURIComponent(seed)}`;

export const initialLogoUrl = (name: string): string =>
  `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name || 'AI')}&backgroundColor=ff6b00,f59e0b,10b981,3b82f6`;

export const handleLogoError = (
  e: SyntheticEvent<HTMLImageElement>,
  name: string,
  domainOrUrl?: string
) => {
  const img = e.currentTarget;
  const stage = img.dataset.logoStage || '0';
  if (stage === '0' && domainOrUrl) {
    const candidate = ddgIconUrl(domainOrUrl);
    if (img.src !== candidate) {
      img.dataset.logoStage = '1';
      img.src = candidate;
      return;
    }
  }
  if (stage !== '2') {
    img.dataset.logoStage = '2';
    img.src = initialLogoUrl(name);
  }
};

export const handleCoverError = (
  e: SyntheticEvent<HTMLImageElement>,
  fallbackSrc?: string
) => {
  const img = e.currentTarget;
  const stage = img.dataset.coverStage || '0';
  if (stage === '0' && fallbackSrc && img.src !== fallbackSrc) {
    img.dataset.coverStage = '1';
    img.src = fallbackSrc;
    return;
  }
  if (stage !== '2') {
    img.dataset.coverStage = '2';
    img.src = FALLBACK_COVER_IMAGE;
  }
};
