import * as migration_20261203_064842_initial from './20261203_064842_initial';
import * as migration_20261204_062350_landing_welcome from './20261204_062350_landing_welcome';

export const migrations = [
  {
    up: migration_20261203_064842_initial.up,
    down: migration_20261203_064842_initial.down,
    name: '20261203_064842_initial',
  },
  {
    up: migration_20261204_062350_landing_welcome.up,
    down: migration_20261204_062350_landing_welcome.down,
    name: '20261204_062350_landing_welcome'
  },
];
