import { DefaultEnemyFactory } from './DefaultEnemyFactory';
import type { IEnemyFactory } from './IEnemyFactory';
import type { IEnemyFactoryFactory } from './IEnemyFactoryFactory';

export class DefaultEnemyFactoryFactory implements IEnemyFactoryFactory {
  createEnemyFactory(): IEnemyFactory {
    return new DefaultEnemyFactory();
  }
}
