import { DefaultEnemyFactoryFactory } from './DefaultEnemyFactoryFactory';
import type { IEnemyFactoryFactory } from './IEnemyFactoryFactory';

/**
 * Entry point for enemy creation.
 * Lets us swap the whole enemy set later (seasonal events, mods, tests)
 * without touching the game code.
 */
export class EnemyFactoryProvider {
  private static factoryFactory: IEnemyFactoryFactory = new DefaultEnemyFactoryFactory();

  static getFactoryFactory(): IEnemyFactoryFactory {
    return EnemyFactoryProvider.factoryFactory;
  }

  static setFactoryFactory(factoryFactory: IEnemyFactoryFactory): void {
    EnemyFactoryProvider.factoryFactory = factoryFactory;
  }
}
