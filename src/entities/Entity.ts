export abstract class Entity {
  dead = false;

  constructor(
    public x: number,
    public y: number,
    public radius: number,
  ) {}

  abstract update(dt: number): void;

  abstract draw(ctx: CanvasRenderingContext2D): void;
}
