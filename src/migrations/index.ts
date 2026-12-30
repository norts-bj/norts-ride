import * as migration_20261230_150005_init from './20261230_150005_init';

export const migrations = [
  {
    up: migration_20261230_150005_init.up,
    down: migration_20261230_150005_init.down,
    name: '20261230_150005_init'
  },
];
