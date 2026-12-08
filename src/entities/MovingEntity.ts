import { Entity } from './Entity';

export abstract class MovingEntity extends Entity {
  vx = 0;
  vy = 0;

  constructor(
    x: number,
    y: number,
    radius: number,
    public speed: number,
  ) {
    super(x, y, radius);
  }

  update(dt: number): void {
    this.move(dt);
  }

  move(dt: number): void {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
  }

  protected steerTowards(targetX: number, targetY: number): void {
    const angle = Math.atan2(targetY - this.y, targetX - this.x);
    this.vx = Math.cos(angle) * this.speed;
    this.vy = Math.sin(angle) * this.speed;
  }
}
