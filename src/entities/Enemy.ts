import type { FlashEvent } from '../EventBus';
import { GameManager } from '../GameManager';
import { hexToRgba } from '../utils/format';
import { distance } from '../utils/math';
import { LivingEntity } from './LivingEntity';

export abstract class Enemy extends LivingEntity {
  damage = 10;
  scoreValue = 10;
  color = '#ffffff';
  stunTimer = 0;

  constructor(x: number, y: number, radius: number, speed: number, hp: number) {
    super(x, y, radius, speed, hp);
  }

  update(dt: number): void {
    if (this.stunTimer > 0) {
      this.stunTimer -= dt;
      return;
    }
    super.update(dt);
  }

  move(dt: number): void {
    const player = GameManager.instance.player;
    this.steerTowards(player.x, player.y);
    super.move(dt);
  }

  applyFlash(event: FlashEvent): void {
    if (this.dead) return;
    if (distance(this.x, this.y, event.x, event.y) > event.radius + this.radius) return;
    this.stunTimer = 1.2;
    GameManager.instance.game.spawnParticles(this.x, this.y, '#ffffff', 3);
    this.takeDamage(1.5);
  }

  protected onDeath(): void {
    GameManager.instance.addScore(this.scoreValue);
    GameManager.instance.game.spawnParticles(this.x, this.y, this.color, 16);
    GameManager.instance.game.playSound('kill');
  }

  protected drawGhost(ctx: CanvasRenderingContext2D, tailDivisor = 160, eyeScale = 0.18): void {
    const r = this.radius;
    const alpha = 0.35 + 0.65 * (this.hp / this.maxHp);
    const time = performance.now() / tailDivisor;

    const glow = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, r * 2.4);
    glow.addColorStop(0, hexToRgba(this.color, 0.35 * alpha));
    glow.addColorStop(1, hexToRgba(this.color, 0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(this.x, this.y, r * 2.4, 0, Math.PI * 2);
    ctx.fill();

    const flicker = this.lit && Math.sin(time * 6) > 0;
    ctx.fillStyle = flicker ? '#ffffff' : hexToRgba(this.color, alpha);
    ctx.beginPath();
    ctx.arc(this.x, this.y, r, Math.PI, 0);
    for (let i = 0; i <= 4; i++) {
      const tx = this.x + r - (i * 2 * r) / 4;
      const ty = this.y + r * 0.9 + Math.sin(time + i * 1.7) * r * 0.18;
      ctx.lineTo(tx, ty);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0b1a2e';
    ctx.beginPath();
    ctx.arc(this.x - r * 0.35, this.y - r * 0.1, r * eyeScale, 0, Math.PI * 2);
    ctx.moveTo(this.x + r * (0.35 + eyeScale), this.y - r * 0.1);
    ctx.arc(this.x + r * 0.35, this.y - r * 0.1, r * eyeScale, 0, Math.PI * 2);
    ctx.fill();
  }
}