import type { IEnemyFactory } from './IEnemyFactory';

export interface IEnemyFactoryFactory {
  createEnemyFactory(): IEnemyFactory;
}
