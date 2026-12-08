import type { HighScoreDto } from './HighScoreDto';
import type { ICloudSyncAdapter } from './ICloudSyncAdapter';

/**
 * Cloud saves are planned for a future version.
 * The adapter is already wired in, so enabling them later won't require changes elsewhere.
 */
export class CloudSyncAdapter implements ICloudSyncAdapter {
  isEnabled(): boolean {
    return false;
  }

  push(dto: HighScoreDto): void {
    if (!this.isEnabled()) return;
    // TODO: send the record to the server once the backend exists
    console.debug('[cloud-sync] push', dto);
  }
}
