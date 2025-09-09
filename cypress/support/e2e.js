// This is processed and loaded automatically before your test files.

// You can put global configuration and behavior here.
// For example, custom commands or event listeners:

// Example: Ignore uncaught exceptions so tests don’t fail
Cypress.on('uncaught:exception', (err, runnable) => {
    return false
  })
  