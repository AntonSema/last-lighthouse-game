import { CloudSyncAdapter } from './CloudSyncAdapter';
import { HighScoreEntity } from './HighScoreEntity';
import { HighScoreMapper } from './HighScoreMapper';
import type { HighScoreModel } from './HighScoreModel';
import type { ICloudSyncAdapter } from './ICloudSyncAdapter';
import type { IHighScoreRepository } from './IHighScoreRepository';
import type { IHighScoreService } from './IHighScoreService';
import { LocalStorageHighScoreRepository } from './LocalStorageHighScoreRepository';

export class HighScoreServiceImpl implements IHighScoreService {
  constructor(
    private readonly repository: IHighScoreRepository = new LocalStorageHighScoreRepository(),
    private readonly cloudSync: ICloudSyncAdapter = new CloudSyncAdapter(),
  ) {}

  getBest(): HighScoreModel | null {
    const entity = this.repository.findBest();
    return entity ? HighScoreMapper.toModel(entity) : null;
  }

  save(score: number, wave: number): void {
    const entity = new HighScoreEntity(score, wave, new Date());
    this.repository.save(entity);
    this.cloudSync.push(HighScoreMapper.toDto(entity));
  }
}
