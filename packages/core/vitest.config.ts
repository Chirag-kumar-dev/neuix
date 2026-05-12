import { defineConfig, mergeConfig } from 'vitest/config';
import shared from '@neuix/vitest-config';

export default mergeConfig(
  shared,
  defineConfig({
    test: {
      environment: 'jsdom',
    },
  })
);
