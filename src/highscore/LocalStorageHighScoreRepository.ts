import { Utils } from '../Utils';
import type { HighScoreDto } from './HighScoreDto';
import type { HighScoreEntity } from './HighScoreEntity';
import { HighScoreMapper } from './HighScoreMapper';
import type { IHighScoreRepository } from './IHighScoreRepository';

const STORAGE_KEY = 'last-lighthouse.highscore';

export class LocalStorageHighScoreRepository implements IHighScoreRepository {
  findBest(): HighScoreEntity | null {
    const dto = Utils.loadJson<HighScoreDto | null>(STORAGE_KEY, null);
    return dto ? HighScoreMapper.fromDto(dto) : null;
  }

  save(entity: HighScoreEntity): void {
    Utils.saveJson(STORAGE_KEY, HighScoreMapper.toDto(entity));
  }
}
