import { describe, expect, it } from 'vitest';
import { normalize } from './ai.utils.js';

describe('normalize', () => {
  it('menerima data yang benar', () => {
    const { draft, fallbackFields } = normalize(
      JSON.stringify({
        title: 'Neon Drift',
        description: 'Balap futuristik',
        genre: 'Racing',
        rating: '4.5',
        releaseYear: 2025,
        price: 30,
        platforms: ['PC', 'PS5'],
        badge: 'New',
        developer: 'Studio A',
      }),
    );
    expect(draft.codeName).toBe('NEON-DRIFT');
    expect(draft.rating).toBe(4.5);
    expect(fallbackFields).toEqual([]);
  });

  it.each(['HACKED', '[1,2]', 'null', undefined])(
    'balasan tidak sesuai format (%s) menjadi draf fallback',
    (content) => {
      const { draft, fallbackFields } = normalize(content, 2026);
      expect(draft.title).toBe('Game Tanpa Judul');
      expect(draft.releaseYear).toBe(2026);
      expect(draft.platforms).toEqual(['PC']);
      expect(fallbackFields).toContain('title');
      expect(JSON.stringify(draft)).not.toContain('HACKED');
    },
  );

  it('menolak nilai di luar rentang dan membuang tag HTML', () => {
    const { draft } = normalize(
      JSON.stringify({
        title: '<script>x</script>Game',
        rating: 99,
        price: -5,
        releaseYear: 'besok',
        platforms: 'PC',
        image: 'http://jahat.example',
      }),
      2026,
    );
    expect(draft.title).not.toContain('<');
    expect(draft.rating).toBe(0);
    expect(draft.price).toBe(0);
    expect(draft.releaseYear).toBe(2026);
    expect(draft).not.toHaveProperty('image');
  });
});
