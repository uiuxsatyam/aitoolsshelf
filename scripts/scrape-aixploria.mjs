import fs from 'fs';
import path from 'path';

const BASE_HOME = 'https://www.aixploria.com/en/';

const SKIP_SLUGS = new Set([
  'ultimate-list-ai',
  'categories-ai',
  'tutorials-video-ai-free-lessons',
  'last-ai',
  'free-ai',
  'ai-news-today',
  'bonus-extras-ai',
  'add-ai',
  'favoris',
  'aixploria-newsletter',
  'verified-ai-tools',
  'ai-freemium',
  'ai-paid',
  'ai-free-trial',
  'ai-news-and-tutorials',
  'best-youtube-videos-about-ai',
  'ai-deals',
  'worldwide-top-ai-conferences-agenda',
  'glossary-lexicon-ai',
  'job-offers-artificial-intelligence-ai',
  'top-100-ai',
  'gpts-list-ai-directory',
  'hubspot-ai-tools-enterprises',
  'featured-on-aixploria',
  'media-kit',
  'about-us',
  'contact',
  'legal-notice',
  'privacy-policy',
]);

function decodeEntities(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;|&#8217;/g, "'")
    .replace(/&#8211;|&#8212;|&ndash;|&mdash;/g, '-')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, ' ')
    .trim();
}

function stripHtml(str = '') {
  return decodeEntities(str.replace(/<[^>]+>/g, ' '));
}

function mapCategory(rawCats = []) {
  const joined = rawCats.join(' ').toLowerCase();
  if (/video|cinema|animation|avatar|dubbing|film/.test(joined)) return 'video';
  if (/image|face swap|photo|art|logo|illustration|upscal/.test(joined)) return 'image';
  if (/music|audio|voice|speech|sound|podcast/.test(joined)) return 'audio';
  if (/code|developer|programming|github|sql|ide|dev/.test(joined)) return 'code';
  if (/character|girlfriend|companion|chat|assistant|bot|support/.test(joined)) return 'chatbots';
  if (/agent|autonomous/.test(joined)) return 'agents';
  if (/automation|workflow|zapier|no-code/.test(joined)) return 'automation';
  if (/marketing|ad|social|copy|brand/.test(joined)) return 'marketing';
  if (/seo|growth/.test(joined)) return 'seo';
  if (/sales|outreach|crm|lead/.test(joined)) return 'sales';
  if (/design|ui|ux|figma|web/.test(joined)) return 'design';
  if (/3d|spatial|game|vr|ar/.test(joined)) return '3d';
  if (/writ|text|blog|story|summar|grammar/.test(joined)) return 'writing';
  if (/research|search|knowledge|academic|science/.test(joined)) return 'research';
  if (/data|analytics|bi|spreadsheet|excel/.test(joined)) return 'analytics';
  if (/educat|learn|tutor|course|study/.test(joined)) return 'education';
  if (/financ|account|invest|trading/.test(joined)) return 'finance';
  if (/legal|law|contract|compliance/.test(joined)) return 'legal';
  if (/health|med|bio/.test(joined)) return 'healthcare';
  if (/translat|language/.test(joined)) return 'translation';
  if (/hr|recruit|resume|job|career/.test(joined)) return 'hr';
  if (/security|eval|guard/.test(joined)) return 'security';
  if (/devops|cloud|infra/.test(joined)) return 'devops';
  return 'productivity';
}

function mapPricing(raw = '') {
  const s = raw.toLowerCase();
  if (s.includes('free-trial') || s.includes('freemium')) return 'Freemium';
  if (s.includes('paid')) return 'Paid';
  if (s.includes('free')) return 'Free';
  return 'Freemium';
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      'Accept': 'text/html,application/xhtml+xml',
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.text();
}

function extractHomeTools(html) {
  const items = new Map();

  // 1) Featured post-items
  const postMatches = html.matchAll(/<div class="post-item[^"]*"[\s\S]*?(?=<div class="post-item|<div class="grid-list")/g);
  for (const m of postMatches) {
    const block = m[0];
    const url = block.match(/data-url="(https:\/\/www\.aixploria\.com\/en\/[^"]+)"/)?.[1];
    const title = decodeEntities(block.match(/data-title="([^"]+)"/)?.[1] || '');
    const desc = decodeEntities(block.match(/data-description="([^"]+)"/)?.[1] || '');
    const icon = block.match(/class="site-icon"[^>]+src="([^"]+)"/)?.[1];
    if (url && title) {
      items.set(url, { pageUrl: url, title, tooltip: desc, icon, isFeatured: true, sectionCat: 'AIxploria Selection' });
    }
  }

  // 2) Grid lists by category
  const gridBlocks = html.matchAll(/<div class="grid-item">[\s\S]*?(?=<div class="grid-item">|<\/div>\s*<\/div>\s*<div class="clear"|<section|<h2)/g);
  for (const gb of gridBlocks) {
    const block = gb[0];
    const sectionCat = decodeEntities(block.match(/data-title="([^"]+)"/)?.[1] || 'AI Tools');
    const liMatches = block.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g);
    for (const lm of liMatches) {
      const li = lm[1];
      const pageUrl = li.match(/href="(https:\/\/www\.aixploria\.com\/en\/([a-z0-9-]+)\/)"/i)?.[1];
      if (!pageUrl) continue;
      const slug = pageUrl.split('/en/')[1].replace(/\//g, '');
      if (SKIP_SLUGS.has(slug)) continue;

      const title = stripHtml(li.match(/<span class="stop-wordy[^"]*"[^>]*>([\s\S]*?)<\/span>/)?.[1] || '');
      const tooltip = decodeEntities(li.match(/data-tooltip="([^"]+)"/)?.[1] || '');
      const iconMatch = li.match(/background-image:\s*url\(['"]?([^'")]+)['"]?\)/)?.[1];
      const pricingRaw = li.match(/websites-(?:ground-)?type-([a-zA-Z-]+)/)?.[1] || '';

      if (!items.has(pageUrl)) {
        items.set(pageUrl, {
          pageUrl,
          title: title || slug,
          tooltip,
          icon: iconMatch,
          pricingRaw,
          sectionCat,
          isFeatured: false,
        });
      }
    }
  }

  return Array.from(items.values());
}

function parseDetailHtml(html, seed) {
  const cardStart = html.indexOf('<div class="card-ai">');
  const noteStart = html.indexOf('class="paddy aix-ainote"');
  const cardSlice = cardStart !== -1 ? html.slice(cardStart, noteStart !== -1 ? noteStart : cardStart + 9000) : '';
  const noteSlice = noteStart !== -1 ? html.slice(noteStart, noteStart + 16000) : '';

  const name = stripHtml(
    cardSlice.match(/class="aix_card-title[^"]*"[^>]*>([\s\S]*?)<\/[a-z0-9]+>/i)?.[1] || seed.title
  );

  const iconRaw =
    cardSlice.match(/class="aix_header-icon"[^>]+src="([^"]+)"/i)?.[1] ||
    cardSlice.match(/src="([^"]+)"[^>]+class="aix_header-icon"/i)?.[1] ||
    seed.icon ||
    '';
  const logo = iconRaw.startsWith('/') ? `https://www.aixploria.com${iconRaw}` : iconRaw;

  const wpPostImg =
    html.match(/class="attachment-full size-full wp-post-image"[^>]+src="([^"]+)"/i)?.[1] ||
    html.match(/src="([^"]+)"[^>]+class="attachment-full size-full wp-post-image"/i)?.[1];
  const ogImg = html.match(/property="og:image" content="([^"]+)"/i)?.[1];
  const rawCover = wpPostImg || ogImg || '';
  const cover = rawCover.startsWith('/') ? `https://www.aixploria.com${rawCover}` : rawCover;

  // Additional screenshots inside noteSlice if any
  const extraImgs = Array.from(
    noteSlice.matchAll(/<img[^>]+src="(https:\/\/www\.aixploria\.com\/(?:wp-content\/uploads|aix-media)\/[^"]+)"/gi)
  )
    .map((m) => m[1])
    .filter((u) => !u.includes('favicon') && !u.includes('vericon') && !u.includes('logo'));

  const screenshots = Array.from(new Set([cover, ...extraImgs].filter(Boolean)));

  // External direct URL if present on specialButton or inside noteSlice CTA
  const specialHref =
    cardSlice.match(/id="specialButton"[^>]+href="([^"]+)"/i)?.[1] ||
    cardSlice.match(/href="([^"]+)"[^>]+id="specialButton"/i)?.[1] ||
    cardSlice.match(/class="button-plus2[^"]*"[^>]+href="([^"]+)"/i)?.[1] ||
    '';

  const isDirectExternal =
    specialHref &&
    specialHref.startsWith('http') &&
    !specialHref.includes('aixploria.com');

  // Also check aix-ainote-cta link if specialHref is /out/
  const ctaHref = noteSlice.match(/class="aix-ainote-cta"[^>]+href="([^"]+)"/i)?.[1] || '';
  const cleanExternal = isDirectExternal
    ? specialHref
    : ctaHref.startsWith('http') && !ctaHref.includes('aixploria.com')
    ? ctaHref
    : seed.pageUrl;

  const pricingMatch = cardSlice.match(/aix_pricing-([a-z-]+)/i)?.[1] || seed.pricingRaw || '';
  const pricing = mapPricing(pricingMatch);

  const cats = Array.from(cardSlice.matchAll(/class="aix_tag"[^>]+title="([^"]+)"/gi)).map((m) =>
    decodeEntities(m[1])
  );
  const rankCat = decodeEntities(cardSlice.match(/class="link-rank-cat"[^>]*>([^<]+)<\/a>/i)?.[1] || '');
  const allCats = Array.from(new Set([rankCat, ...cats, seed.sectionCat].filter(Boolean)));
  const category = mapCategory(allCats);

  const ratingStr = cardSlice.match(/class="kksr-legend"[^>]*>([\s\S]*?)<\/div>/i)?.[1] || '';
  const parsedRating = parseFloat(ratingStr.replace(/[^\d.]/g, ''));
  const rating = parsedRating >= 1 && parsedRating <= 5 ? Number(parsedRating.toFixed(1)) : 4.6;

  // Paragraphs from aix-ainote (skip date line)
  const noteParagraphs = Array.from(noteSlice.matchAll(/<p(?![^>]*aix-ainote-date)[^>]*>([\s\S]*?)<\/p>/gi))
    .map((m) => stripHtml(m[1]))
    .filter((t) => t.length > 40 && !t.startsWith('Updated on'));

  const metaDesc = decodeEntities(html.match(/name="description" content="([^"]+)"/i)?.[1] || '');
  const taglineRaw = seed.tooltip || noteParagraphs[0] || metaDesc || `${name} AI tool on AIxploria.`;
  const tagline = taglineRaw.length > 140 ? `${taglineRaw.slice(0, 137).trim()}...` : taglineRaw;
  const description = noteParagraphs.slice(0, 2).join(' ') || seed.tooltip || metaDesc || tagline;

  // Pros / features
  const prosBlock = noteSlice.match(/class="aix-ainote-col aix-ainote-pros"[\s\S]*?<\/ul>/i)?.[0] || '';
  const features = Array.from(prosBlock.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi))
    .map((m) => stripHtml(m[1]))
    .filter((t) => t.length > 3)
    .slice(0, 4);

  const tags = allCats
    .filter((c) => !['Latest AI', 'AIxploria Selection', 'SuperTools'].includes(c))
    .slice(0, 3);
  if (tags.length === 0) tags.push('AI Tool');

  // If cover is missing or still points to generic aixploria mascot, fall back to thum.io on external url
  const validCover =
    cover && !cover.includes('aixploria-mascoot') && !cover.includes('aixploria-logo')
      ? cover
      : `https://image.thum.io/get/width/1200/crop/675/${cleanExternal}`;

  let validLogo = logo;
  if (!validLogo || validLogo.includes('aixploria-favicon') || validLogo.includes('aixploria-logo') || validLogo.includes('aixploria-mascoot')) {
    try {
      const host = new URL(cleanExternal).hostname;
      validLogo = `https://www.google.com/s2/favicons?domain=${host}&sz=128`;
    } catch {
      validLogo = validCover;
    }
  }

  const slug = seed.pageUrl.split('/en/')[1].replace(/\//g, '');

  return {
    id: `aix-${slug}`,
    name,
    tagline,
    description,
    logo: validLogo,
    category,
    tags,
    pricing,
    rating,
    isFeatured: seed.isFeatured || allCats.includes('AIxploria Selection') || allCats.includes('SuperTools'),
    isTrending: allCats.includes('SuperTools') || seed.isFeatured,
    isNew: allCats.includes('Latest AI'),
    url: cleanExternal,
    features: features.length > 0 ? features : [`${allCats[0] || 'AI'} Workflow`, 'Web Application', 'AIxploria Verified'],
    useCases: [allCats[0] || 'Creators', 'Teams', 'Productivity'],
    thumbnail: validCover,
    screenshots: screenshots.length > 0 ? screenshots : [validCover],
    dateAdded: '2026-12-16',
  };
}

async function run() {
  console.log('Fetching AIxploria homepage...');
  const homeHtml = await fetchText(BASE_HOME);
  const seeds = extractHomeTools(homeHtml);
  console.log(`Found ${seeds.length} unique tools on aixploria.com/en/`);

  const results = [];
  const CONCURRENCY = 8;
  for (let i = 0; i < seeds.length; i += CONCURRENCY) {
    const batch = seeds.slice(i, i + CONCURRENCY);
    const settled = await Promise.allSettled(
      batch.map(async (seed) => {
        const html = await fetchText(seed.pageUrl);
        return parseDetailHtml(html, seed);
      })
    );
    for (const s of settled) {
      if (s.status === 'fulfilled' && s.value.name) {
        results.push(s.value);
      }
    }
    console.log(`Scraped ${Math.min(i + CONCURRENCY, seeds.length)}/${seeds.length} (${results.length} ok)`);
  }

  const outPath = path.resolve(process.cwd(), 'src/data/aixploriaTools.ts');
  const content = `import type { Tool } from '../types';

export const AIXPLORIA_TOOLS: Tool[] = ${JSON.stringify(results, null, 2)};
`;
  fs.writeFileSync(outPath, content, 'utf8');
  console.log(`Wrote ${results.length} tools to ${outPath}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
