import { describe, test, expect } from 'vitest';
import * as fc from 'fast-check';
import { readFileSync } from 'fs';
import { join } from 'path';

// Helper function to load and parse HTML
function loadPortfolioHTML() {
  const htmlPath = join(process.cwd(), 'index.html');
  const htmlContent = readFileSync(htmlPath, 'utf-8');
  
  // Create a DOM parser (jsdom provides global DOMParser)
  const doc = new DOMParser().parseFromString(htmlContent, 'text/html');
  
  return doc;
}

// Helper function to get main sections from the document
function getMainSections(doc) {
  const main = doc.querySelector('main');
  if (!main) return [];
  
  return Array.from(main.querySelectorAll('section[id]'));
}

describe('Property Tests: Website Structure', () => {
  /**
   * Feature: personal-portfolio-website, Property 1: Website Structure Completeness
   * **Validates: Requirements 1.1**
   * 
   * For any portfolio website instance, the DOM should contain exactly seven main sections 
   * with the correct semantic identifiers: hero, about, skills, experience, projects, contact, and footer.
   */
  test('Property 1: Website Structure Completeness', () => {
    fc.assert(
      fc.property(
        // We don't need random data for this structural test, but we use a constant property
        // to ensure the test runs multiple times and validates the invariant
        fc.constant(true),
        (testRun) => {
          // Load the actual HTML document
          const doc = loadPortfolioHTML();
          
          // Get all main sections
          const sections = getMainSections(doc);
          
          // Expected section IDs in order
          const expectedSections = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];
          
          // Verify we have exactly the expected number of main sections
          expect(sections.length).toBe(expectedSections.length);
          
          // Verify each section has the correct ID
          expectedSections.forEach((expectedId, index) => {
            expect(sections[index]).toBeDefined();
            expect(sections[index].id).toBe(expectedId);
            expect(sections[index].tagName.toLowerCase()).toBe('section');
          });
          
          // Verify footer exists separately (not in main)
          const footer = doc.querySelector('footer');
          expect(footer).toBeDefined();
          expect(footer.classList.contains('footer')).toBe(true);
          
          // Verify main element exists and contains all sections
          const main = doc.querySelector('main');
          expect(main).toBeDefined();
          
          // Verify navigation exists
          const nav = doc.querySelector('nav');
          expect(nav).toBeDefined();
          expect(nav.classList.contains('navbar')).toBe(true);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Additional structural validation tests
   */
  test('Property 1a: Section semantic structure validation', () => {
    fc.assert(
      fc.property(
        fc.constant(true),
        (testRun) => {
          const doc = loadPortfolioHTML();
          const sections = getMainSections(doc);
          
          // Each section should have proper semantic structure
          sections.forEach(section => {
            // Each section should have an ID
            expect(section.id).toBeTruthy();
            expect(section.id.length).toBeGreaterThan(0);
            
            // Each section should contain a container or content wrapper
            const hasContainer = section.querySelector('.container') || 
                                section.querySelector('.hero-container') ||
                                section.querySelector('[class*="content"]');
            expect(hasContainer).toBeTruthy();
            
            // Each section should have a title (h1, h2, or equivalent)
            if (section.id !== 'hero') { // Hero has different title structure
              const hasTitle = section.querySelector('h1, h2, h3, .section-title, .hero-name');
              expect(hasTitle).toBeTruthy();
            }
          });
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  test('Property 1b: Navigation links correspond to sections', () => {
    fc.assert(
      fc.property(
        fc.constant(true),
        (testRun) => {
          const doc = loadPortfolioHTML();
          
          // Get navigation links
          const navLinks = Array.from(doc.querySelectorAll('.nav-link[href^="#"]'));
          expect(navLinks.length).toBeGreaterThan(0);
          
          // Get main sections
          const sections = getMainSections(doc);
          const sectionIds = sections.map(section => section.id);
          
          // Each navigation link should correspond to an existing section
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            const targetId = href.substring(1); // Remove the '#'
            
            // The target should exist as a section or be a valid page element
            const targetExists = sectionIds.includes(targetId) || 
                                doc.querySelector(`#${targetId}`) !== null;
            expect(targetExists).toBe(true);
          });
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});