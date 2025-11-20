// ***********************************************************
// This file is processed and loaded automatically before your test files.
// You can add custom commands and overwrite existing commands.
// ***********************************************************

// Import commands (uncomment when you create custom commands)
// import './commands';

// Prevent TypeScript errors for custom commands
declare global {
  namespace Cypress {
    interface Chainable {
      // Add custom command types here
      // checkA11y(): Chainable<void>;
    }
  }
}

// Hide fetch/XHR requests from command log (cleaner output)
const app = window.top;
if (app && !app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML =
    '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');
  app.document.head.appendChild(style);
}

export {};