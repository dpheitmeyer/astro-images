import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Run tests in Node environment since we're testing build output
    environment: 'node',
    
    // Include test files
    include: ['tests/**/*.test.ts'],
    
    // Global test timeout
    testTimeout: 30000,
    
    // Run build before tests if needed
    //globalSetup: './tests/global-setup.ts',
  },
});
