export class HighScoreEntity {
  constructor(
    public readonly score: number,
    public readonly wave: number,
    public readonly savedAt: Date,
  ) {}
}
