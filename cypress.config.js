const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // Base URL for your application
    // Override with CYPRESS_BASE_URL environment variable
    // Default: Laravel (8000), Next.js (3000), Vite (5173)
    baseUrl: process.env.CYPRESS_BASE_URL || 'http://localhost:8000',

    // Default viewport size
    viewportWidth: 1280,
    viewportHeight: 720,

    // Screenshot settings for Claude feedback
    screenshotOnRunFailure: true,
    screenshotsFolder: 'cypress/screenshots',

    // Video recording (useful for debugging)
    video: false,
    videosFolder: 'cypress/videos',

    // Downloads folder
    downloadsFolder: 'cypress/downloads',

    // Spec pattern - includes both permanent E2E tests and temporary task specs
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',

    // Support file
    supportFile: 'cypress/support/e2e.js',

    // Timeouts
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,

    // Retry configuration
    retries: {
      runMode: 2,
      openMode: 0,
    },

    setupNodeEvents(on, config) {
      // Implement node event listeners here if needed
      // Example: on('task', { ... })
    },
  },
})
