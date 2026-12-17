import type { APIRoute } from 'astro';

export const prerender = false;

type TargetLang = 'en' | 'fr' | 'es' | 'ru';
const ALLOWED_TARGETS = new Set<TargetLang>(['en', 'fr', 'es', 'ru']);

const translationCache = new Map<string, string>();
const MAX_CACHE = 8000;

const PROTECTED_TERMS = [
  'Studio HustleHub București',
  'Studio HustleHub',
  'WSOD.PROD',
  'HUSTLEHUB',
  'wsod.cloud',
  'Ableton Live 12 Suite',
  'Ableton Live 12',
  'Ableton 12',
  'Universal Audio Apollo Twin X Heritage',
  'Apollo Twin X Heritage',
  'Apollo Twin X',
  'Apollo X',
  'Lewitt LCT 540 S',
  'EVE Audio SC207',
  'Audio-Technica',
  'Intrarea Crișul Alb 17',
  'Constantin Brâncoveanu',
  'Brâncoveanu',
  'ART & SOUND CREATION SRL',
  'ROONRC.J40/13058/2022',
  'J40/13058/2022',
  '@hustlehubmusic.ro',
  '@HustleHubMusic',
  '@wsod.prod',
  'Instagram',
  'WhatsApp',
  'YouTube',
  'TikTok',
  'Facebook',
  'Spotify',
  'Apple Music',
  'Google Maps',
  'Google Street View',
  'Fan Link',
  'Melodic Rap',
  'Boom Bap',
  'Voice-Over',
  'Afrotrap',
  'Reggaeton',
  'Hip-Hop',
  'Dance-Pop',
  'Dubbing',
  'Phunk',
  'Trap',
  'Drill',
  'Unison',
  'Hi-Z',
  'Billy W',
  'QAZ',
  'TRIG',
  'ARME LETALE',
  'PRESTO',
  'BARCA',
  'WHITE',
].sort((a, b) => b.length - a.length);

const BATCH_SEP = '\n[[[HH_SEP_991]]]\n';

function protectTerms(text: string): { masked: string; tokens: string[] } {
  const tokens: string[] = [];
  let masked = text;
  for (const term of PROTECTED_TERMS) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(escaped, 'g');
    masked = masked.replace(re, (m) => {
      const idx = tokens.length;
      tokens.push(m);
      return `__HHT${idx}__`;
    });
  }
  return { masked, tokens };
}

function restoreTerms(text: string, tokens: string[]): string {
  let out = text;
  for (let i = 0; i < tokens.length; i++) {
    const re = new RegExp(`__\\s*HHT\\s*${i}\\s*__`, 'gi');
    out = out.replace(re, () => tokens[i]);
  }
  return out;
}

async function translateBatchViaGoogle(items: string[], target: TargetLang): Promise<string[]> {
  if (!items.length) return [];
  const protectedList = items.map(protectTerms);
  const joined = protectedList.map((p) => p.masked).join(BATCH_SEP);

  const url =
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ro&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(joined)}`;

  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as Array<Array<[string, ...unknown[]]>>;
    const full = (data?.[0] || []).map((part) => part?.[0] || '').join('');
    const split = full.split(/\s*\[\[\[HH_SEP_991\]\]\]\s*/);

    if (split.length === items.length) {
      return split.map((part, idx) => restoreTerms(part.trim(), protectedList[idx].tokens) || items[idx]);
    }
    if (items.length > 1) {
      const mid = Math.ceil(items.length / 2);
      const [left, right] = await Promise.all([
        translateBatchViaGoogle(items.slice(0, mid), target),
        translateBatchViaGoogle(items.slice(mid), target),
      ]);
      return [...left, ...right];
    }
    const single = restoreTerms(full.trim(), protectedList[0].tokens);
    return [single || items[0]];
  } catch {
    return items;
  }
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as { target?: string; texts?: unknown };
    const target = body?.target as TargetLang;
    if (!ALLOWED_TARGETS.has(target)) {
      return new Response(JSON.stringify({ error: 'Unsupported language' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (!Array.isArray(body?.texts)) {
      return new Response(JSON.stringify({ error: 'Invalid texts payload' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const inputTexts = body.texts
      .slice(0, 80)
      .map((t) => (typeof t === 'string' ? t.slice(0, 1800) : ''));

    const results = new Array<string>(inputTexts.length);
    const missingIdx: number[] = [];
    const missingTxt: string[] = [];

    for (let i = 0; i < inputTexts.length; i++) {
      const raw = inputTexts[i];
      if (!raw.trim()) {
        results[i] = raw;
        continue;
      }
      const key = `${target}::${raw}`;
      const hit = translationCache.get(key);
      if (hit !== undefined) {
        results[i] = hit;
      } else {
        missingIdx.push(i);
        missingTxt.push(raw);
      }
    }

    let cursor = 0;
    while (cursor < missingTxt.length) {
      const batchTexts: string[] = [];
      const batchIndices: number[] = [];
      let charSum = 0;
      while (cursor < missingTxt.length) {
        const nextText = missingTxt[cursor];
        if (batchTexts.length > 0 && charSum + nextText.length > 2000) break;
        batchTexts.push(nextText);
        batchIndices.push(missingIdx[cursor]);
        charSum += nextText.length + 20;
        cursor++;
        if (batchTexts.length >= 25) break;
      }
      const translated = await translateBatchViaGoogle(batchTexts, target);
      for (let j = 0; j < batchIndices.length; j++) {
        const idx = batchIndices[j];
        const orig = inputTexts[idx];
        const tr = translated[j] || orig;
        results[idx] = tr;
        if (tr !== orig) {
          if (translationCache.size >= MAX_CACHE) {
            const firstKey = translationCache.keys().next().value;
            if (firstKey) translationCache.delete(firstKey);
          }
          translationCache.set(`${target}::${orig}`, tr);
        }
      }
    }

    return new Response(JSON.stringify({ target, translations: results }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Translation failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
