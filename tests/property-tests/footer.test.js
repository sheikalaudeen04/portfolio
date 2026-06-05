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

// Helper function to get social media links from footer
function getSocialMediaLinks(doc) {
  const footer = doc.querySelector('footer.footer');
  if (!footer) return [];
  
  // Get social media links that should open in new tabs (external links)
  const socialLinks = Array.from(footer.querySelectorAll('.social-link[href^="http"]'));
  return socialLinks;
}

// Helper function to get all footer links
function getFooterLinks(doc) {
  const footer = doc.querySelector('footer.footer');
  if (!footer) return [];
  
  return Array.from(footer.querySelectorAll('a[href]'));
}

describe('Property Tests: Footer Functionality', () => {
  /**
   * Feature: personal-portfolio-website, Property 11: Social Media Link Behavior
   * **Validates: Requirements 9.2**
   * 
   * For any social media link in the footer, clicking it should open the target URL 
   * in a new tab while preserving the current portfolio session.
   */
  test('Property 11: Social Media Link Behavior', () => {
    fc.assert(
      fc.property(
        // We don't need random data for this structural test, but we use a constant property
        // to ensure the test runs multiple times and validates the invariant
        fc.constant(true),
        (testRun) => {
          // Load the actual HTML document
          const doc = loadPortfolioHTML();
          
          // Get social media links from footer
          const socialLinks = getSocialMediaLinks(doc);
          
          // Verify that social media links exist
          expect(socialLinks.length).toBeGreaterThan(0);
          
          // Test each social media link
          socialLinks.forEach(link => {
            const href = link.getAttribute('href');
            const target = link.getAttribute('target');
            const rel = link.getAttribute('rel');
            
            // Verify the link has a valid external URL
            expect(href).toBeTruthy();
            expect(href.startsWith('http')).toBe(true);
            
            // Verify the link opens in a new tab
            expect(target).toBe('_blank');
            
            // Verify proper security attributes are present
            expect(rel).toBeTruthy();
            expect(rel).toContain('noopener');
            expect(rel).toContain('noreferrer');
            
            // Verify the link has proper accessibility attributes
            const title = link.getAttribute('title');
            expect(title).toBeTruthy();
            expect(title.length).toBeGreaterThan(0);
            
            // Verify the link contains proper content (icon and text)
            const svg = link.querySelector('svg');
            const span = link.querySelector('span');
            expect(svg).toBeTruthy();
            expect(span).toBeTruthy();
            expect(span.textContent.trim().length).toBeGreaterThan(0);
          });
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Additional footer link validation tests
   */
  test('Property 11a: Footer link accessibility and structure', () => {
    fc.assert(
      fc.property(
        fc.constant(true),
        (testRun) => {
          const doc = loadPortfolioHTML();
          const footer = doc.querySelector('footer.footer');
          
          // Verify footer exists
          expect(footer).toBeTruthy();
          
          // Get all footer links
          const footerLinks = getFooterLinks(doc);
          expect(footerLinks.length).toBeGreaterThan(0);
          
          footerLinks.forEach(link => {
            const href = link.getAttribute('href');
            
            // Every link should have a valid href
            expect(href).toBeTruthy();
            expect(href.length).toBeGreaterThan(0);
            
            // External links should have proper security attributes
            if (href.startsWith('http')) {
              expect(link.getAttribute('target')).toBe('_blank');
              const rel = link.getAttribute('rel');
              expect(rel).toBeTruthy();
              expect(rel).toContain('noopener');
            }
            
            // Links should have accessible content
            const hasText = link.textContent.trim().length > 0;
            const hasAriaLabel = link.getAttribute('aria-label');
            const hasTitle = link.getAttribute('title');
            
            // Link should have either visible text, aria-label, or title for accessibility
            expect(hasText || hasAriaLabel || hasTitle).toBe(true);
          });
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  test('Property 11b: Social media link platform validation', () => {
    fc.assert(
      fc.property(
        fc.constant(true),
        (testRun) => {
          const doc = loadPortfolioHTML();
          const socialLinks = getSocialMediaLinks(doc);
          
          // Define expected social media platforms and their URL patterns
          const expectedPlatforms = [
            { name: 'github', pattern: /github\.com/, required: true },
            { name: 'linkedin', pattern: /linkedin\.com/, required: true },
            { name: 'twitter', pattern: /twitter\.com/, required: false },
            { name: 'instagram', pattern: /instagram\.com/, required: false }
          ];
          
          // Check that required platforms are present
          const requiredPlatforms = expectedPlatforms.filter(p => p.required);
          requiredPlatforms.forEach(platform => {
            const platformLink = socialLinks.find(link => 
              platform.pattern.test(link.getAttribute('href'))
            );
            expect(platformLink).toBeTruthy();
            
            if (platformLink) {
              // Verify the link has appropriate class name
              const className = platformLink.className;
              expect(className).toContain(platform.name);
              
              // Verify the link has proper title
              const title = platformLink.getAttribute('title');
              expect(title.toLowerCase()).toContain(platform.name);
            }
          });
          
          // Verify all social links follow the expected structure
          socialLinks.forEach(link => {
            const href = link.getAttribute('href');
            const className = link.className;
            
            // Should have social-link class
            expect(className).toContain('social-link');
            
            // Should match one of the expected platforms
            const matchesPlatform = expectedPlatforms.some(platform => 
              platform.pattern.test(href)
            );
            
            // Allow email links as social links too
            const isEmailLink = href.startsWith('mailto:');
            
            expect(matchesPlatform || isEmailLink).toBe(true);
          });
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  test('Property 11c: Footer social section completeness', () => {
    fc.assert(
      fc.property(
        fc.constant(true),
        (testRun) => {
          const doc = loadPortfolioHTML();
          const footer = doc.querySelector('footer.footer');
          
          // Verify footer social section exists
          const socialSection = footer.querySelector('.footer-social');
          expect(socialSection).toBeTruthy();
          
          // Verify social section has proper heading
          const heading = socialSection.querySelector('h4');
          expect(heading).toBeTruthy();
          expect(heading.textContent.trim()).toBe('Connect With Me');
          
          // Verify social links container exists
          const socialLinksContainer = socialSection.querySelector('.social-links');
          expect(socialLinksContainer).toBeTruthy();
          
          // Verify social links are properly contained
          const socialLinks = socialLinksContainer.querySelectorAll('.social-link');
          expect(socialLinks.length).toBeGreaterThan(0);
          
          // Verify each social link has proper structure
          socialLinks.forEach(link => {
            // Should have SVG icon
            const svg = link.querySelector('svg');
            expect(svg).toBeTruthy();
            expect(svg.getAttribute('aria-hidden')).toBe('true');
            
            // Should have text span
            const span = link.querySelector('span');
            expect(span).toBeTruthy();
            expect(span.textContent.trim().length).toBeGreaterThan(0);
          });
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});