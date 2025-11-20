import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    // Base URL for your Astro dev server or preview server
    baseUrl: 'http://localhost:4321',
    
    // Where to find test files
    specPattern: 'cypress/e2e/**/*.cy.{js,ts}',
    
    // Where to store screenshots and videos
    screenshotsFolder: 'cypress/screenshots',
    videosFolder: 'cypress/videos',
    
    // Viewport settings
    viewportWidth: 1280,
    viewportHeight: 720,
    
    // Timeouts
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    
    // Don't record video by default (saves time in CI)
    video: false,
    
    setupNodeEvents(on, config) {
      // Implement node event listeners here if needed
    },
  },
});