import type { HighScoreModel } from './HighScoreModel';

export interface IHighScoreService {
  getBest(): HighScoreModel | null;
  save(score: number, wave: number): void;
}
