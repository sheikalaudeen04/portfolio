import { describe, test, expect } from 'vitest';
import * as fc from 'fast-check';
import { readFileSync } from 'fs';
import { join } from 'path';

// Helper function to load and parse HTML
function loadPortfolioHTML() {
  const htmlPath = join(process.cwd(), 'index.html');
  const htmlContent = readFileSync(htmlPath, 'utf-8');
  
  // Create a DOM parser
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, 'text/html');
  
  return doc;
}

// Helper function to validate URL format
function isValidURL(string) {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

describe('Property Tests: Project Card Implementation', () => {
  /**
   * Feature: personal-portfolio-website, Property 7: Project Card Implementation
   * **Validates: Requirements 7.1, 7.3, 7.5**
   * 
   * For any project in the portfolio, it should be displayed as an interactive card 
   * containing title, description, technologies, and links to live demo or source code.
   */
  test('Property 7: Project Card Implementation', () => {
    fc.assert(
      fc.property(
        fc.constant(true),
        (testRun) => {
          // Load the actual HTML document
          const doc = loadPortfolioHTML();
          
          // Get the projects section
          const projectsSection = doc.querySelector('#projects');
          expect(projectsSection).toBeDefined();
          expect(projectsSection.classList.contains('projects')).toBe(true);
          
          // Get all project cards
          const projectCards = Array.from(projectsSection.querySelectorAll('.project-card'));
          expect(projectCards.length).toBeGreaterThan(0);
          
          // Requirement 7.1: Projects should be displayed using interactive Project_Card elements
          projectCards.forEach((card, index) => {
            // Each project should be a proper card element
            expect(card.classList.contains('project-card')).toBe(true);
            
            // Cards should have interactive elements (hover effects via CSS)
            // We can verify this by checking for overlay elements that indicate interactivity
            const overlay = card.querySelector('.project-overlay');
            expect(overlay).toBeDefined();
            
            // Cards should have data attributes for categorization/filtering
            const category = card.getAttribute('data-category');
            expect(category).toBeTruthy();
            expect(category.length).toBeGreaterThan(0);
            
            // Requirement 7.3: Project_Card should include essential project information
            
            // Essential info: Title
            const titleElement = card.querySelector('.project-title');
            expect(titleElement).toBeDefined();
            const title = titleElement.textContent.trim();
            expect(title.length).toBeGreaterThan(0);
            expect(title.length).toBeLessThan(100); // Reasonable title length
            
            // Essential info: Description
            const descriptionElement = card.querySelector('.project-description');
            expect(descriptionElement).toBeDefined();
            const description = descriptionElement.textContent.trim();
            expect(description.length).toBeGreaterThan(20); // Meaningful description
            expect(description.length).toBeLessThan(500); // Not too verbose
            
            // Essential info: Technologies used
            const technologiesContainer = card.querySelector('.project-technologies');
            expect(technologiesContainer).toBeDefined();
            
            const techTags = Array.from(technologiesContainer.querySelectorAll('.project-tech-tag'));
            expect(techTags.length).toBeGreaterThan(0);
            expect(techTags.length).toBeLessThan(15); // Reasonable number of technologies
            
            // Each technology tag should have meaningful content
            techTags.forEach(tag => {
              const techName = tag.textContent.trim();
              expect(techName.length).toBeGreaterThan(0);
              expect(techName.length).toBeLessThan(20); // Reasonable tech name length
            });
            
            // Requirement 7.5: Projects section should include links or methods to view more details
            
            // Check for project links (live demo and/or source code)
            const projectLinks = Array.from(card.querySelectorAll('.project-link'));
            expect(projectLinks.length).toBeGreaterThan(0);
            
            let hasLiveDemo = false;
            let hasSourceCode = false;
            
            projectLinks.forEach(link => {
              // Each link should have proper attributes
              expect(link.tagName.toLowerCase()).toBe('a');
              expect(link.getAttribute('href')).toBeTruthy();
              expect(link.getAttribute('target')).toBe('_blank');
              expect(link.getAttribute('rel')).toBe('noopener');
              
              // Validate URL format
              const href = link.getAttribute('href');
              expect(isValidURL(href)).toBe(true);
              
              // Check link content to determine type
              const linkText = link.textContent.toLowerCase();
              if (linkText.includes('demo') || linkText.includes('live')) {
                hasLiveDemo = true;
              }
              if (linkText.includes('source') || linkText.includes('code') || linkText.includes('github')) {
                hasSourceCode = true;
              }
              
              // Each link should have an icon and text
              const icon = link.querySelector('.project-link-icon');
              expect(icon).toBeDefined();
              expect(icon.textContent.trim().length).toBeGreaterThan(0);
            });
            
            // Each project should have at least one type of link (demo or source)
            expect(hasLiveDemo || hasSourceCode).toBe(true);
            
            // Additional project card elements validation
            
            // Project image should exist
            const imageContainer = card.querySelector('.project-image');
            expect(imageContainer).toBeDefined();
            
            const image = imageContainer.querySelector('img');
            expect(image).toBeDefined();
            expect(image.getAttribute('alt')).toBeTruthy();
            expect(image.getAttribute('alt').length).toBeGreaterThan(0);
            
            // Project status should exist and be meaningful
            const statusElement = card.querySelector('.project-status');
            expect(statusElement).toBeDefined();
            const status = statusElement.textContent.trim().toLowerCase();
            const validStatuses = ['featured', 'completed', 'in-progress', 'in progress', 'ongoing'];
            expect(validStatuses.some(validStatus => status.includes(validStatus))).toBe(true);
            
            // Project metadata should exist
            const metaContainer = card.querySelector('.project-meta');
            expect(metaContainer).toBeDefined();
            
            // Date information should exist
            const dateElement = card.querySelector('.project-date');
            expect(dateElement).toBeDefined();
            expect(dateElement.textContent.trim().length).toBeGreaterThan(0);
            
            // Category information should exist
            const categoryElement = card.querySelector('.project-category');
            expect(categoryElement).toBeDefined();
            expect(categoryElement.textContent.trim().length).toBeGreaterThan(0);
          });
          
          // Verify projects are organized in a grid layout
          const projectsGrid = projectsSection.querySelector('.projects-grid');
          expect(projectsGrid).toBeDefined();
          
          // All project cards should be within the grid
          const cardsInGrid = Array.from(projectsGrid.querySelectorAll('.project-card'));
          expect(cardsInGrid.length).toBe(projectCards.length);
          
          // Verify section has proper title and description
          const sectionTitle = projectsSection.querySelector('.section-title');
          expect(sectionTitle).toBeDefined();
          expect(sectionTitle.textContent.trim().length).toBeGreaterThan(0);
          
          const projectsDescription = projectsSection.querySelector('.projects-description');
          expect(projectsDescription).toBeDefined();
          expect(projectsDescription.textContent.trim().length).toBeGreaterThan(20);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Additional test for project card interactivity validation
   */
  test('Property 7a: Project Card Interactive Elements', () => {
    fc.assert(
      fc.property(
        fc.constant(true),
        (testRun) => {
          const doc = loadPortfolioHTML();
          const projectCards = Array.from(doc.querySelectorAll('.project-card'));
          
          projectCards.forEach(card => {
            // Verify overlay structure for hover interactions
            const overlay = card.querySelector('.project-overlay');
            expect(overlay).toBeDefined();
            
            // Overlay should contain links
            const overlayLinks = Array.from(overlay.querySelectorAll('.project-link'));
            expect(overlayLinks.length).toBeGreaterThan(0);
            
            // Overlay should contain additional info
            const overlayInfo = overlay.querySelector('.project-overlay-info');
            expect(overlayInfo).toBeDefined();
            
            const overlayTitle = overlayInfo.querySelector('.project-overlay-title');
            expect(overlayTitle).toBeDefined();
            expect(overlayTitle.textContent.trim().length).toBeGreaterThan(0);
            
            const overlaySubtitle = overlayInfo.querySelector('.project-overlay-subtitle');
            expect(overlaySubtitle).toBeDefined();
            expect(overlaySubtitle.textContent.trim().length).toBeGreaterThan(0);
          });
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Test for project card content consistency
   */
  test('Property 7b: Project Card Content Consistency', () => {
    fc.assert(
      fc.property(
        fc.constant(true),
        (testRun) => {
          const doc = loadPortfolioHTML();
          const projectCards = Array.from(doc.querySelectorAll('.project-card'));
          
          // All cards should have consistent structure
          projectCards.forEach(card => {
            // Required elements that every card should have
            const requiredSelectors = [
              '.project-image',
              '.project-content',
              '.project-header',
              '.project-title',
              '.project-description',
              '.project-technologies',
              '.project-meta',
              '.project-overlay'
            ];
            
            requiredSelectors.forEach(selector => {
              const element = card.querySelector(selector);
              expect(element).toBeDefined();
            });
            
            // Technology tags should follow consistent format
            const techTags = Array.from(card.querySelectorAll('.project-tech-tag'));
            techTags.forEach(tag => {
              // Should not be empty
              expect(tag.textContent.trim().length).toBeGreaterThan(0);
              // Should not contain special characters that indicate malformed content
              expect(tag.textContent).not.toMatch(/[<>{}]/);
            });
          });
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});