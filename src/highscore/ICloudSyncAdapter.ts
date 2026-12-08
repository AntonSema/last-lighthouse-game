import type { HighScoreDto } from './HighScoreDto';

export interface ICloudSyncAdapter {
  isEnabled(): boolean;
  push(dto: HighScoreDto): void;
}
