import type { Enemy } from '../entities/Enemy';
import type { EnemyType } from '../types';

export interface IEnemyFactory {
  createEnemy(type: EnemyType, x: number, y: number): Enemy;
}
