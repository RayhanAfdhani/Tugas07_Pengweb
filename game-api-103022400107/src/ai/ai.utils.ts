export interface GameDraft {
  title: string;
  codeName: string;
  description: string;
  genre: string;
  rating: number;
  releaseYear: number;
  price: number;
  platforms: string[];
  badge: string;
  developer: string;
}

export interface NormalizedDraft {
  draft: GameDraft;
  /** Nama field yang memakai nilai fallback, supaya pengguna memeriksanya. */
  fallbackFields: string[];
}

/** Buang tag HTML dan karakter kontrol, rapikan spasi, batasi panjang. */
function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001f\u007f<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/** Hanya menerima angka (atau teks angka) di dalam rentang. */
function toNumber(value: unknown, min: number, max: number): number | null {
  if (typeof value !== 'number' && typeof value !== 'string') return null;
  if (typeof value === 'string' && value.trim() === '') return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
}

function parseObject(content: unknown): Record<string, unknown> {
  if (typeof content !== 'string') return {};
  try {
    const parsed: unknown = JSON.parse(content);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

/**
 * Validasi ulang setiap field dari model. Balasan mentah tidak pernah
 * diteruskan: apa pun isinya, hasilnya selalu draf dengan format yang benar.
 */
export function normalize(
  content: unknown,
  currentYear = new Date().getFullYear(),
): NormalizedDraft {
  const raw = parseObject(content);
  const fallbackFields: string[] = [];

  const pick = <T>(field: string, value: T | null | '', fallback: T): T => {
    if (value === null || value === '') {
      fallbackFields.push(field);
      return fallback;
    }
    return value;
  };

  const title = pick('title', cleanText(raw.title, 100), 'Game Tanpa Judul');

  const platformList = Array.isArray(raw.platforms)
    ? raw.platforms.map((p) => cleanText(p, 30)).filter(Boolean).slice(0, 6)
    : [];

  const year = toNumber(raw.releaseYear, 1970, 2035);

  const draft: GameDraft = {
    title,
    codeName:
      title
        .toUpperCase()
        .replace(/[^A-Z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'TANPA-KODE',
    description: pick(
      'description',
      cleanText(raw.description, 300),
      'Belum ada deskripsi.',
    ),
    genre: pick('genre', cleanText(raw.genre, 50), 'Lainnya'),
    rating: pick('rating', toNumber(raw.rating, 0, 5), 0),
    releaseYear: pick(
      'releaseYear',
      year === null ? null : Math.trunc(year),
      currentYear,
    ),
    price: pick('price', toNumber(raw.price, 0, 1000), 0),
    platforms: pick('platforms', platformList.length ? platformList : null, [
      'PC',
    ]),
    badge: pick('badge', cleanText(raw.badge, 30), 'New'),
    developer: pick(
      'developer',
      cleanText(raw.developer, 80),
      'Tidak diketahui',
    ),
  };

  return { draft, fallbackFields };
}
