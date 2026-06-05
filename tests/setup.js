// Test setup file
import { beforeEach } from 'vitest';

// Setup DOM environment for each test
beforeEach(() => {
  // Clear the document body
  document.body.innerHTML = '';
  
  // Reset any global state if needed
  if (typeof window !== 'undefined') {
    // Reset window properties that might be modified by tests
    window.location.hash = '';
  }
});