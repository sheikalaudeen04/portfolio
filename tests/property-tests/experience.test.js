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

// Helper function to parse date ranges for chronological validation
function parseDateRange(dateText) {
  const months = {
    'january': 1, 'february': 2, 'march': 3, 'april': 4, 'may': 5, 'june': 6,
    'july': 7, 'august': 8, 'september': 9, 'october': 10, 'november': 11, 'december': 12
  };
  
  const lowerDateText = dateText.toLowerCase();
  
  // Handle "Present" dates
  if (lowerDateText.includes('present')) {
    const currentDate = new Date();
    return {
      startYear: currentDate.getFullYear(),
      startMonth: currentDate.getMonth() + 1,
      endYear: currentDate.getFullYear(),
      endMonth: currentDate.getMonth() + 1,
      isPresent: true
    };
  }
  
  // Extract years
  const yearMatches = dateText.match(/\b(20\d{2})\b/g);
  if (!yearMatches || yearMatches.length === 0) {
    // Fallback for dates without clear year format
    return {
      startYear: 2020,
      startMonth: 1,
      endYear: 2020,
      endMonth: 12,
      isPresent: false
    };
  }
  
  // Extract months
  const monthNames = Object.keys(months);
  const foundMonths = monthNames.filter(month => lowerDateText.includes(month));
  
  let startYear, startMonth, endYear, endMonth;
  
  if (yearMatches.length === 1) {
    // Single year (e.g., "January 2022")
    startYear = endYear = parseInt(yearMatches[0], 10);
    startMonth = foundMonths.length > 0 ? months[foundMonths[0]] : 1;
    endMonth = foundMonths.length > 1 ? months[foundMonths[1]] : 12;
  } else {
    // Date range (e.g., "June 2023 - December 2023")
    startYear = parseInt(yearMatches[0], 10);
    endYear = parseInt(yearMatches[1], 10);
    startMonth = foundMonths.length > 0 ? months[foundMonths[0]] : 1;
    endMonth = foundMonths.length > 1 ? months[foundMonths[1]] : 12;
  }
  
  return {
    startYear,
    startMonth,
    endYear,
    endMonth,
    isPresent: false
  };
}

describe('Property Tests: Experience Data Organization', () => {
  /**
   * Feature: personal-portfolio-website, Property 6: Experience Data Organization
   * **Validates: Requirements 6.2, 6.3**
   * 
   * For any collection of experience entries, they should be organized in chronological order 
   * and each entry should contain all required fields (duration, role, achievements).
   */
  test('Property 6: Experience Data Organization', () => {
    fc.assert(
      fc.property(
        fc.constant(true),
        (testRun) => {
          // Load the actual HTML document
          const doc = loadPortfolioHTML();
          
          // Get the experience section
          const experienceSection = doc.querySelector('#experience');
          expect(experienceSection).toBeDefined();
          expect(experienceSection.classList.contains('experience')).toBe(true);
          
          // Get all timeline items (experience entries)
          const timelineItems = Array.from(experienceSection.querySelectorAll('.timeline-item'));
          expect(timelineItems.length).toBeGreaterThan(0);
          
          // Requirement 6.2: Experience entries should be organized in chronological order
          const experienceDates = [];
          timelineItems.forEach(item => {
            const dateElement = item.querySelector('.timeline-date');
            expect(dateElement).toBeDefined();
            
            const dateText = dateElement.textContent.trim();
            expect(dateText.length).toBeGreaterThan(0);
            
            // Extract and parse dates for chronological validation
            const dateInfo = parseDateRange(dateText);
            experienceDates.push(dateInfo);
          });
          
          // Verify chronological order (most recent first)
          for (let i = 0; i < experienceDates.length - 1; i++) {
            const currentDate = experienceDates[i];
            const nextDate = experienceDates[i + 1];
            
            // Current experience should be more recent than or equal to the next one
            expect(currentDate.startYear).toBeGreaterThanOrEqual(nextDate.startYear);
            
            // If same year, check months
            if (currentDate.startYear === nextDate.startYear) {
              expect(currentDate.startMonth).toBeGreaterThanOrEqual(nextDate.startMonth);
            }
          }
          
          // Requirement 6.3: Each entry should contain all required fields
          timelineItems.forEach((item, index) => {
            // Required field: Title/Role
            const titleElement = item.querySelector('.timeline-title');
            expect(titleElement).toBeDefined();
            expect(titleElement.textContent.trim().length).toBeGreaterThan(0);
            
            // Required field: Company/Organization
            const companyElement = item.querySelector('.timeline-company');
            expect(companyElement).toBeDefined();
            expect(companyElement.textContent.trim().length).toBeGreaterThan(0);
            
            // Required field: Duration (already validated above)
            const dateElement = item.querySelector('.timeline-date');
            expect(dateElement).toBeDefined();
            expect(dateElement.textContent.trim().length).toBeGreaterThan(0);
            
            // Required field: Type/Category
            const typeElement = item.querySelector('.timeline-type');
            expect(typeElement).toBeDefined();
            expect(typeElement.textContent.trim().length).toBeGreaterThan(0);
            
            // Required field: Description
            const descriptionElement = item.querySelector('.timeline-description');
            expect(descriptionElement).toBeDefined();
            expect(descriptionElement.textContent.trim().length).toBeGreaterThan(50);
            
            // Required field: Achievements/Key points
            const achievementsElement = item.querySelector('.timeline-achievements');
            expect(achievementsElement).toBeDefined();
            
            const achievementsList = achievementsElement.querySelector('ul');
            expect(achievementsList).toBeDefined();
            
            const achievementItems = Array.from(achievementsList.querySelectorAll('li'));
            expect(achievementItems.length).toBeGreaterThan(0);
            
            // Each achievement should have meaningful content
            achievementItems.forEach(achievement => {
              expect(achievement.textContent.trim().length).toBeGreaterThan(10);
            });
            
            // Required field: Technologies used
            const technologiesElement = item.querySelector('.timeline-technologies');
            expect(technologiesElement).toBeDefined();
            
            const techTags = Array.from(technologiesElement.querySelectorAll('.tech-tag'));
            expect(techTags.length).toBeGreaterThan(0);
            
            // Each technology tag should have meaningful content
            techTags.forEach(tag => {
              expect(tag.textContent.trim().length).toBeGreaterThan(0);
              expect(tag.textContent.trim().length).toBeLessThan(20);
            });
          });
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});