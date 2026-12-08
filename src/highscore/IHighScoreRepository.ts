import type { HighScoreEntity } from './HighScoreEntity';

export interface IHighScoreRepository {
  findBest(): HighScoreEntity | null;
  save(entity: HighScoreEntity): void;
}
