/**
 * Common helpers used across the game.
 */
export class Utils {
  static clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }

  static lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
  }

  static distance(x1: number, y1: number, x2: number, y2: number): number {
    return Math.hypot(x2 - x1, y2 - y1);
  }

  static angleTo(fromX: number, fromY: number, toX: number, toY: number): number {
    return Math.atan2(toY - fromY, toX - fromX);
  }

  /** Signed difference a - b, normalized to (-PI, PI]. */
  static angleDiff(a: number, b: number): number {
    let d = (a - b) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d <= -Math.PI) d += Math.PI * 2;
    return d;
  }

  static randomRange(min: number, max: number): number {
    return min + Math.random() * (max - min);
  }

  static chance(probability: number): boolean {
    return Math.random() < probability;
  }

  static shuffle<T>(items: T[]): T[] {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  static hexToRgba(hex: string, alpha: number): string {
    const value = parseInt(hex.slice(1), 16);
    const r = (value >> 16) & 255;
    const g = (value >> 8) & 255;
    const b = value & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  static formatScore(score: number): string {
    return Math.floor(score).toString().padStart(6, '0');
  }

  static formatDate(date: Date): string {
    return date.toLocaleDateString('uk-UA');
  }

  static loadJson<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  static saveJson(key: string, value: unknown): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage may be full or disabled (private mode)
    }
  }

  static isTouchDevice(): boolean {
    return window.matchMedia('(pointer: coarse)').matches;
  }

  static vibrate(ms: number): void {
    if ('vibrate' in navigator) navigator.vibrate(ms);
  }
}
