/** What the UI shows. */
export class HighScoreModel {
  constructor(
    public readonly score: number,
    public readonly wave: number,
    public readonly savedAtLabel: string,
  ) {}
}
