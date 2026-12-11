import { Utils } from './Utils';

const STORAGE_KEY = 'last-lighthouse.highscore';

export interface HighScore {
  score: number;
  wave: number;
  savedAtLabel: string;
}

interface StoredHighScore {
  score: number | string;
  wave: number | string;
  savedAt: string;
}

export class HighScoreStore {
  getBest(): HighScore | null {
    const raw = Utils.loadJson<StoredHighScore | null>(STORAGE_KEY, null);
    if (!raw) return null;

    const score = Number(raw.score);
    const wave = Number(raw.wave);
    if (!Number.isFinite(score) || !Number.isFinite(wave)) return null;

    const date = new Date(raw.savedAt);
    const savedAtLabel = Number.isNaN(date.getTime()) ? '' : Utils.formatDate(date);
    return { score, wave, savedAtLabel };
  }

  save(score: number, wave: number): void {
    Utils.saveJson(STORAGE_KEY, {
      score,
      wave,
      savedAt: new Date().toISOString(),
    });
  }
}