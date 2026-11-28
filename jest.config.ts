import type { Config } from '@jest/types';

const config: Config.InitialOptions = {
  verbose: true,
  watchman: false,
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest'
  },
  testPathIgnorePatterns: ['/node_modules/', '/dist/']
};

export default config;
