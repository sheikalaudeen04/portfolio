// ===================================
// MAIN JAVASCRIPT FILE
// ===================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio JavaScript loaded successfully!');
    // EmailJS configuration - can be set via window.EMAILJS_CONFIG in index.html
    const EMAILJS_CONFIG = window.EMAILJS_CONFIG || {
        userID: 'YOUR_EMAILJS_USER_ID',
        serviceID: 'YOUR_SERVICE_ID',
        templateID: 'YOUR_TEMPLATE_ID'
    };

    if (window.emailjs && EMAILJS_CONFIG.userID) {
        try {
            emailjs.init(EMAILJS_CONFIG.userID);
            console.log('EmailJS initialized');
        } catch (err) {
            console.warn('EmailJS init failed', err);
        }
    }
    
    // Initialize all components
    initThemeToggle(); // Re-enabled for dual theme system
    initNavigation();
    initScrollAnimations();
    initSkillsAnimation();
    initExperienceAnimation();
    initProjectsInteractions();
    initCertificationsInteractions();
    initContactForm();
    initFooterInteractions();
    initSmoothScrolling();
    initAntigravityEffect();
    initGradientText();
    
    // Test alert to confirm JS is working
    setTimeout(() => {
        console.log('All components initialized');
    }, 1000);
});

// ===================================
// ANTIGRAVITY BACKGROUND EFFECT
// ===================================
function initAntigravityEffect() {
    console.log('Initializing Antigravity Effect...');
    
    // Add particle effect to all main sections
    const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'certifications', 'contact'];
    
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            createParticleEffect(section);
            console.log(`Particle effect added to ${sectionId} section`);
        }
    });
}

function createParticleEffect(section) {
    // Create container for particles
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-background';
    particleContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    
    // Make sure section has relative positioning
    if (getComputedStyle(section).position === 'static') {
        section.style.position = 'relative';
    }
    
    // Insert particle container at the beginning
    section.insertBefore(particleContainer, section.firstChild);
    
    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    `;
    
    particleContainer.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    let mouse = { x: section.offsetWidth / 2, y: section.offsetHeight / 2 };
    
    // Set canvas size
    function resize() {
        canvas.width = section.offsetWidth;
        canvas.height = section.offsetHeight;
        mouse.x = canvas.width / 2;
        mouse.y = canvas.height / 2;
        
        // Recreate particles when resizing
        createParticles();
    }
    
    // Create particles - using same logic as test file
    function createParticles() {
        particles.length = 0; // Clear existing particles
        
        const particleCount = Math.min(100, Math.floor((canvas.width * canvas.height) / 10000));
        
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: 0,
                vy: 0,
                size: Math.random() * 4 + 2,
                originalX: Math.random() * canvas.width,
                originalY: Math.random() * canvas.height
            });
        }
    }
    
    resize();
    window.addEventListener('resize', resize);
    
    // Mouse tracking - exactly like test file
    section.addEventListener('mousemove', (e) => {
        const rect = section.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    
    // Get theme-appropriate color
    function getParticleColor() {
        const theme = document.body.getAttribute('data-theme');
        return theme === 'dark' ? '#3b82f6' : '#2563eb';
    }
    
    // Animation loop - exactly like test file
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const currentColor = getParticleColor();
        
        particles.forEach(particle => {
            const dx = mouse.x - particle.x;
            const dy = mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                const angle = Math.atan2(dy, dx);
                const targetX = mouse.x + Math.cos(angle) * 80;
                const targetY = mouse.y + Math.sin(angle) * 80;
                
                particle.x += (targetX - particle.x) * 0.05;
                particle.y += (targetY - particle.y) * 0.05;
            } else {
                particle.x += (particle.originalX - particle.x) * 0.02;
                particle.y += (particle.originalY - particle.y) * 0.02;
            }

            // Draw particle - exactly like test file
            const gradient = ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.size
            );
            gradient.addColorStop(0, currentColor);
            gradient.addColorStop(1, currentColor + '00');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ===================================
// THEME TOGGLE FUNCTIONALITY
// ===================================
function initThemeToggle() {
    const themeCheckbox = document.getElementById('theme-checkbox');
    const body = document.body;
    
    // Check for saved theme preference or default to 'light'
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    
    // Set checkbox state based on saved theme
    if (themeCheckbox) {
        themeCheckbox.checked = savedTheme === 'dark';
        
        // Add event listener for checkbox change
        themeCheckbox.addEventListener('change', function() {
            const newTheme = this.checked ? 'dark' : 'light';
            
            // Apply theme with smooth transition
            body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
            body.setAttribute('data-theme', newTheme);
            
            // Save theme preference
            localStorage.setItem('theme', newTheme);
            
            // Remove transition after animation completes
            setTimeout(() => {
                body.style.transition = '';
            }, 300);
        });
        
        // Add keyboard support
        themeCheckbox.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.checked = !this.checked;
                this.dispatchEvent(new Event('change'));
            }
        });
    }
}

// ===================================
// NAVIGATION FUNCTIONALITY
// ===================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const currentTheme = document.body.getAttribute('data-theme');
        
        if (window.scrollY > 50) {
            if (currentTheme === 'dark') {
                navbar.style.background = 'rgba(11, 15, 26, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.1)';
            }
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
        } else {
            if (currentTheme === 'dark') {
                navbar.style.background = 'rgba(11, 15, 26, 0.05)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.05)';
            }
            navbar.style.boxShadow = 'none';
        }
    });

    // Active section highlighting
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                navLinks.forEach(link => link.classList.remove('active'));
                // Add active class to current section's nav link
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    }

    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
    // Initial call to set active link
    updateActiveNavLink();
}

// ===================================
// SMOOTH SCROLLING
// ===================================
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Smooth scrolling for CTA buttons
    const ctaButtons = document.querySelectorAll('.hero-cta .btn');
    ctaButtons.forEach(button => {
        if (button.getAttribute('href').startsWith('#')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 70;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        }
    });
}

// ===================================
// SCROLL ANIMATIONS
// ===================================
function initScrollAnimations() {
    // Create intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add animation classes and observe elements
    const animatedElements = [
        { selector: '.about-content', class: 'fade-in' },
        { selector: '.skill-category', class: 'fade-in' },
        { selector: '.experience-card', class: 'fade-in' },
        { selector: '.project-card', class: 'fade-in' },
        { selector: '.contact-content', class: 'fade-in' }
    ];

    animatedElements.forEach(({ selector, class: animationClass }) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            element.classList.add(animationClass);
            element.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(element);
        });
    });
}

// ===================================
// SKILLS ANIMATION
// ===================================
function initSkillsAnimation() {
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillCategories = document.querySelectorAll('.skill-category');
    const skillItems = document.querySelectorAll('.skill-item');
    let skillsAnimated = false;

    // Enhanced intersection observer for skills section
    const skillsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                // Animate skill categories first
                animateSkillCategories();
                
                // Then animate skill bars with stagger
                setTimeout(() => {
                    animateSkillBars();
                }, 300);
                
                skillsAnimated = true;
            }
        });
    }, { 
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    // Animate skill categories with staggered timing
    function animateSkillCategories() {
        skillCategories.forEach((category, index) => {
            setTimeout(() => {
                category.style.opacity = '0';
                category.style.transform = 'translateY(30px)';
                category.style.transition = 'all 0.6s ease-out';
                
                // Trigger animation
                requestAnimationFrame(() => {
                    category.style.opacity = '1';
                    category.style.transform = 'translateY(0)';
                });
            }, index * 200);
        });
    }

    // Animate skill bars with enhanced effects
    function animateSkillBars() {
        skillBars.forEach((bar, index) => {
            const width = bar.getAttribute('data-width');
            const skillItem = bar.closest('.skill-item');
            
            setTimeout(() => {
                // Add entrance animation to skill item
                if (skillItem) {
                    skillItem.style.opacity = '0';
                    skillItem.style.transform = 'translateX(-20px)';
                    skillItem.style.transition = 'all 0.5s ease-out';
                    
                    requestAnimationFrame(() => {
                        skillItem.style.opacity = '1';
                        skillItem.style.transform = 'translateX(0)';
                    });
                }
                
                // Animate progress bar
                setTimeout(() => {
                    bar.style.width = width + '%';
                    
                    // Add completion effect
                    setTimeout(() => {
                        bar.classList.add('completed');
                    }, 1200);
                }, 200);
                
            }, index * 150);
        });
    }

    // Add hover effects for individual skill items
    skillItems.forEach(item => {
        const progressBar = item.querySelector('.skill-progress');
        const skillLevel = item.querySelector('.skill-level');
        
        item.addEventListener('mouseenter', function() {
            // Enhance progress bar on hover
            if (progressBar) {
                progressBar.style.transform = 'scaleY(1.2)';
                progressBar.style.transition = 'transform 0.3s ease';
            }
            
            // Animate skill level badge
            if (skillLevel) {
                skillLevel.style.transform = 'scale(1.1) rotate(2deg)';
                skillLevel.style.transition = 'transform 0.3s ease';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            // Reset progress bar
            if (progressBar) {
                progressBar.style.transform = 'scaleY(1)';
            }
            
            // Reset skill level badge
            if (skillLevel) {
                skillLevel.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // Add click interaction for skill items
    skillItems.forEach(item => {
        item.addEventListener('click', function() {
            const skillName = item.querySelector('.skill-name').textContent;
            const skillLevel = item.querySelector('.skill-level').textContent;
            const skillExperience = item.querySelector('.skill-experience').textContent;
            
            // Create a subtle feedback effect
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Optional: Log skill interaction (can be used for analytics)
            console.log(`Skill clicked: ${skillName} (${skillLevel}, ${skillExperience})`);
        });
    });

    // Add category hover effects
    skillCategories.forEach(category => {
        const categoryIcon = category.querySelector('.category-icon');
        const skillItemsInCategory = category.querySelectorAll('.skill-item');
        
        category.addEventListener('mouseenter', function() {
            // Rotate category icon
            if (categoryIcon) {
                categoryIcon.style.transform = 'rotate(5deg) scale(1.1)';
            }
            
            // Subtle highlight effect for all skills in category
            skillItemsInCategory.forEach((item, index) => {
                setTimeout(() => {
                    item.style.borderColor = 'var(--primary-color)';
                    item.style.borderWidth = '1px';
                    item.style.borderStyle = 'solid';
                }, index * 50);
            });
        });
        
        category.addEventListener('mouseleave', function() {
            // Reset category icon
            if (categoryIcon) {
                categoryIcon.style.transform = 'rotate(0deg) scale(1)';
            }
            
            // Reset skill items
            skillItemsInCategory.forEach(item => {
                item.style.borderColor = 'transparent';
            });
        });
    });

    // Add scroll-triggered re-animation for skill bars (optional enhancement)
    const reAnimateObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.skill-progress');
                if (progressBar && skillsAnimated) {
                    // Add a subtle pulse effect when scrolling back into view
                    progressBar.style.animation = 'pulse-progress 0.6s ease-out';
                    setTimeout(() => {
                        progressBar.style.animation = '';
                    }, 600);
                }
            }
        });
    }, { threshold: 0.8 });

    // Observe each skill item for re-animation
    skillItems.forEach(item => {
        reAnimateObserver.observe(item);
    });
}

// ===================================
// TIMELINE ANIMATION
// ===================================
function initTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const experienceSection = document.getElementById('experience');
    const timelineLine = document.querySelector('.timeline-line');
    let timelineAnimated = false;

    // Enhanced intersection observer for timeline section
    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !timelineAnimated) {
                // Animate timeline line first
                animateTimelineLine();
                
                // Then animate timeline items with stagger
                setTimeout(() => {
                    animateTimelineItems();
                }, 500);
                
                timelineAnimated = true;
            }
        });
    }, { 
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    });

    if (experienceSection) {
        timelineObserver.observe(experienceSection);
    }

    // Animate timeline line
    function animateTimelineLine() {
        if (timelineLine) {
            timelineLine.style.height = '0';
            timelineLine.style.transition = 'height 1.5s ease-out';
            
            setTimeout(() => {
                timelineLine.style.height = '100%';
            }, 100);
        }
    }

    // Animate timeline items with staggered timing and enhanced effects
    function animateTimelineItems() {
        timelineItems.forEach((item, index) => {
            setTimeout(() => {
                // Add main visibility class
                item.classList.add('visible');
                
                // Animate marker with bounce effect
                const marker = item.querySelector('.timeline-marker');
                if (marker) {
                    marker.style.transform = 'scale(0)';
                    marker.style.transition = 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                    
                    setTimeout(() => {
                        marker.style.transform = 'scale(1)';
                    }, 200);
                }
                
                // Animate content with slide effect
                const content = item.querySelector('.timeline-content');
                if (content) {
                    const isEven = index % 2 === 1; // Adjust for desktop alternating layout
                    const slideDirection = window.innerWidth >= 768 && isEven ? 'translateX(50px)' : 'translateX(-50px)';
                    
                    content.style.opacity = '0';
                    content.style.transform = `${slideDirection} translateY(20px)`;
                    content.style.transition = 'all 0.8s ease-out';
                    
                    setTimeout(() => {
                        content.style.opacity = '1';
                        content.style.transform = 'translateX(0) translateY(0)';
                    }, 400);
                }
                
                // Animate tech tags with wave effect
                const techTags = item.querySelectorAll('.tech-tag');
                techTags.forEach((tag, tagIndex) => {
                    tag.style.opacity = '0';
                    tag.style.transform = 'translateY(20px)';
                    tag.style.transition = 'all 0.4s ease-out';
                    
                    setTimeout(() => {
                        tag.style.opacity = '1';
                        tag.style.transform = 'translateY(0)';
                    }, 600 + (tagIndex * 100));
                });
                
            }, index * 300);
        });
    }

    // Individual timeline item observers for scroll-triggered re-animation
    const itemObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add subtle re-entrance animation
                const content = entry.target.querySelector('.timeline-content');
                if (content && timelineAnimated) {
                    content.style.animation = 'subtle-bounce 0.6s ease-out';
                    setTimeout(() => {
                        content.style.animation = '';
                    }, 600);
                }
            }
        });
    }, { 
        threshold: 0.4,
        rootMargin: '0px 0px -50px 0px'
    });

    timelineItems.forEach(item => {
        itemObserver.observe(item);
    });

    // Enhanced hover effects for timeline items
    timelineItems.forEach((item, index) => {
        const marker = item.querySelector('.timeline-marker');
        const techTags = item.querySelectorAll('.tech-tag');
        const achievements = item.querySelectorAll('.timeline-achievements li');
        const timelineType = item.querySelector('.timeline-type');
        
        item.addEventListener('mouseenter', function() {
            // Enhance marker with glow effect
            if (marker) {
                marker.style.transform = 'scale(1.3)';
                marker.style.borderColor = 'var(--accent-color)';
                marker.style.boxShadow = '0 0 0 4px var(--background-primary), 0 0 20px rgba(245, 158, 11, 0.4)';
            }
            
            // Animate tech tags with staggered hover
            techTags.forEach((tag, tagIndex) => {
                setTimeout(() => {
                    tag.style.transform = 'translateY(-3px) scale(1.05)';
                    tag.style.background = 'var(--accent-color)';
                    tag.style.boxShadow = '0 6px 12px rgba(245, 158, 11, 0.3)';
                }, tagIndex * 50);
            });
            
            // Animate achievements with slide effect
            achievements.forEach((achievement, achIndex) => {
                setTimeout(() => {
                    achievement.style.transform = 'translateX(8px)';
                    achievement.style.color = 'var(--text-primary)';
                    achievement.style.fontWeight = 'var(--font-weight-medium)';
                }, achIndex * 80);
            });
            
            // Enhance timeline type badge
            if (timelineType) {
                timelineType.style.transform = 'scale(1.1)';
                timelineType.style.background = 'rgba(245, 158, 11, 0.2)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            // Reset marker
            if (marker) {
                marker.style.transform = 'scale(1)';
                marker.style.borderColor = 'var(--primary-color)';
                marker.style.boxShadow = '0 0 0 4px var(--background-primary)';
            }
            
            // Reset tech tags
            techTags.forEach(tag => {
                tag.style.transform = 'translateY(0) scale(1)';
                tag.style.background = 'var(--primary-color)';
                tag.style.boxShadow = 'none';
            });
            
            // Reset achievements
            achievements.forEach(achievement => {
                achievement.style.transform = 'translateX(0)';
                achievement.style.color = 'var(--text-secondary)';
                achievement.style.fontWeight = 'var(--font-weight-normal)';
            });
            
            // Reset timeline type badge
            if (timelineType) {
                timelineType.style.transform = 'scale(1)';
                timelineType.style.background = 'rgba(245, 158, 11, 0.1)';
            }
        });
    });

    // Enhanced click interaction for tech tags with cross-highlighting
    const allTechTags = document.querySelectorAll('.timeline-technologies .tech-tag');
    allTechTags.forEach(tag => {
        tag.addEventListener('click', function(e) {
            e.preventDefault();
            const techName = this.textContent.trim();
            
            // Create ripple effect
            createRippleEffect(this, e);
            
            // Highlight all instances of the same technology
            highlightTechnology(techName, allTechTags);
            
            // Log interaction for analytics
            console.log(`Technology clicked: ${techName}`);
        });
    });

    // Create ripple effect for tech tag clicks
    function createRippleEffect(element, event) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Highlight technology across all timeline items
    function highlightTechnology(techName, allTags) {
        // Reset all tags first
        allTags.forEach(tag => {
            tag.style.background = 'var(--primary-color)';
            tag.style.transform = 'scale(1)';
        });
        
        // Highlight matching tags
        const matchingTags = Array.from(allTags).filter(tag => 
            tag.textContent.trim().toLowerCase() === techName.toLowerCase()
        );
        
        matchingTags.forEach((tag, index) => {
            setTimeout(() => {
                tag.style.background = 'var(--accent-color)';
                tag.style.transform = 'scale(1.1)';
                tag.style.boxShadow = '0 4px 12px rgba(245, 158, 11, 0.4)';
                
                // Reset after 2 seconds
                setTimeout(() => {
                    tag.style.background = 'var(--primary-color)';
                    tag.style.transform = 'scale(1)';
                    tag.style.boxShadow = 'none';
                }, 2000);
            }, index * 100);
        });
    }

    // Enhanced scroll-triggered counter animation for experience summary
    const statNumbers = document.querySelectorAll('.experience-summary .stat-number');
    const summaryObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                const finalValue = statNumber.textContent.trim();
                
                // Animate numeric values
                if (!isNaN(finalValue.replace('+', '')) && finalValue !== '∞') {
                    const numericValue = parseInt(finalValue.replace('+', ''));
                    const hasPlus = finalValue.includes('+');
                    animateCounter(statNumber, 0, numericValue, 2000, hasPlus);
                } else if (finalValue === '∞') {
                    // Special animation for infinity symbol
                    statNumber.style.animation = 'pulse-infinity 2s ease-in-out infinite';
                }
            }
        });
    }, { threshold: 0.8 });

    statNumbers.forEach(stat => {
        summaryObserver.observe(stat);
    });

    // Enhanced counter animation function with easing
    function animateCounter(element, start, end, duration, hasPlus = false) {
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Enhanced easing function for smoother animation
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(start + (end - start) * easeOutCubic);
            
            element.textContent = currentValue + (hasPlus ? '+' : '');
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = end + (hasPlus ? '+' : '');
                // Add completion effect
                element.style.animation = 'counter-complete 0.5s ease-out';
                setTimeout(() => {
                    element.style.animation = '';
                }, 500);
            }
        }
        
        requestAnimationFrame(updateCounter);
    }

    // Add scroll progress indicator for timeline
    const timelineProgress = document.createElement('div');
    timelineProgress.className = 'timeline-progress';
    timelineProgress.style.cssText = `
        position: fixed;
        top: 50%;
        right: 20px;
        width: 4px;
        height: 200px;
        background: rgba(37, 99, 235, 0.2);
        border-radius: 2px;
        z-index: 100;
        transform: translateY(-50%);
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const progressFill = document.createElement('div');
    progressFill.style.cssText = `
        width: 100%;
        height: 0%;
        background: linear-gradient(180deg, var(--primary-color), var(--accent-color));
        border-radius: 2px;
        transition: height 0.3s ease;
    `;
    
    timelineProgress.appendChild(progressFill);
    document.body.appendChild(timelineProgress);

    // Update progress indicator on scroll
    window.addEventListener('scroll', throttle(() => {
        if (experienceSection) {
            const sectionTop = experienceSection.offsetTop;
            const sectionHeight = experienceSection.offsetHeight;
            const scrollTop = window.pageYOffset;
            const windowHeight = window.innerHeight;
            
            const sectionStart = sectionTop - windowHeight / 2;
            const sectionEnd = sectionTop + sectionHeight - windowHeight / 2;
            
            if (scrollTop >= sectionStart && scrollTop <= sectionEnd) {
                timelineProgress.style.opacity = '1';
                const progress = (scrollTop - sectionStart) / (sectionEnd - sectionStart);
                progressFill.style.height = Math.min(progress * 100, 100) + '%';
            } else {
                timelineProgress.style.opacity = '0';
            }
        }
    }, 16));
}

// ===================================
// CERTIFICATIONS INTERACTIONS FUNCTIONALITY
// ===================================
function initCertificationsInteractions() {
    const certificateCards = document.querySelectorAll('.certificate-card');
    const certificationsSection = document.getElementById('certifications');
    
    if (!certificateCards.length) return;
    
    console.log('Initializing certifications interactions...');
    
    // Enhanced interactions for certificate cards
    certificateCards.forEach((card, index) => {
        const flipContainer = card.querySelector('.certificate-flip-container');
        const certificateFront = card.querySelector('.certificate-front');
        const certificateBack = card.querySelector('.certificate-back');
        const certificateBadge = card.querySelector('.certificate-badge');
        const certificateLink = card.querySelector('.certificate-link');
        const certificateSkills = card.querySelectorAll('.certificate-skills li');
        
        let isFlipped = false;
        let flipTimeout;
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            // Clear any existing timeout
            clearTimeout(flipTimeout);
            
            // Add entrance animation to skills on back
            if (certificateSkills.length > 0) {
                certificateSkills.forEach((skill, skillIndex) => {
                    skill.style.opacity = '0';
                    skill.style.transform = 'translateY(10px)';
                    skill.style.transition = 'all 0.3s ease-out';
                    
                    setTimeout(() => {
                        skill.style.opacity = '1';
                        skill.style.transform = 'translateY(0)';
                    }, 800 + (skillIndex * 100)); // Delay for flip animation + stagger
                });
            }
            
            // Enhance badge animation
            if (certificateBadge) {
                certificateBadge.style.transform = 'scale(1.1) rotate(5deg)';
                certificateBadge.style.boxShadow = '0 6px 20px rgba(37, 99, 235, 0.4)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            // Reset skills animation
            certificateSkills.forEach(skill => {
                skill.style.opacity = '';
                skill.style.transform = '';
                skill.style.transition = '';
            });
            
            // Reset badge
            if (certificateBadge) {
                certificateBadge.style.transform = '';
                certificateBadge.style.boxShadow = '';
            }
        });
        
        // Click interaction for mobile devices
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on certificate link
            if (e.target.closest('.certificate-link')) return;
            
            // No flip on click - cards show actions directly on the front now
            
            // Log interaction for analytics
            const certificateTitle = this.querySelector('.certificate-title').textContent;
            console.log(`Certificate clicked: ${certificateTitle}`);
        });
        
        // Enhanced certificate link interactions
        if (certificateLink) {
            certificateLink.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault(); // ensure default navigation doesn't get blocked by other handlers

                // Add click effect
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);

                const certificateTitle = card.querySelector('.certificate-title').textContent;
                const href = this.getAttribute('href');
                console.log(`Certificate link clicked: ${certificateTitle} -> ${href}`);

                // Open the certificate explicitly in a new tab/window to avoid issues with overlays
                try {
                    window.open(href, '_blank', 'noopener');
                } catch (err) {
                    // As a fallback, set location (will navigate current tab)
                    window.location.href = href;
                }
            });
        }
        
        // Skill tag interactions
        certificateSkills.forEach(skill => {
            skill.addEventListener('click', function(e) {
                e.stopPropagation();
                const skillName = this.textContent.trim();
                
                // Highlight skill across all certificates
                highlightCertificationSkill(skillName);
                
                console.log(`Certification skill clicked: ${skillName}`);
            });
        });
    });
    
    // Intersection observer for certificate cards animation
    const certificateObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered entrance animation
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    entry.target.style.opacity = '1';
                }, index * 200);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all certificate cards
    certificateCards.forEach(card => {
        // Set initial state for animation (fade only; avoid transform transitions to prevent hover shift)
        card.style.opacity = '0';
        card.style.transition = 'opacity 0.6s ease-out';
        
        certificateObserver.observe(card);
    });
    
    // Initialize certificate statistics animation
    initCertificateStatsAnimation();
    
    console.log(`Certifications interactions initialized for ${certificateCards.length} certificates`);
}

// Highlight skill across all certificates
function highlightCertificationSkill(skillName) {
    const allSkills = document.querySelectorAll('.certificate-skills li');
    
    // Reset all skills first
    allSkills.forEach(skill => {
        skill.style.background = '';
        skill.style.color = '';
        skill.style.transform = '';
        skill.style.borderColor = '';
    });
    
    // Highlight matching skills
    allSkills.forEach(skill => {
        if (skill.textContent.trim().toLowerCase().includes(skillName.toLowerCase())) {
            skill.style.background = 'var(--primary-color)';
            skill.style.color = 'white';
            skill.style.transform = 'scale(1.05)';
            skill.style.borderColor = 'var(--primary-color)';
        }
    });
    
    // Reset highlighting after 3 seconds
    setTimeout(() => {
        allSkills.forEach(skill => {
            skill.style.background = '';
            skill.style.color = '';
            skill.style.transform = '';
            skill.style.borderColor = '';
        });
    }, 3000);
}

// Initialize certificate statistics animation
function initCertificateStatsAnimation() {
    const certificationsSection = document.getElementById('certifications');
    const statNumbers = document.querySelectorAll('.certifications-summary .stat-number');
    let statsAnimated = false;

    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                // Animate certificate statistics
                statNumbers.forEach((statNumber, index) => {
                    setTimeout(() => {
                        const finalValue = statNumber.textContent.trim();
                        
                        // Animate numeric values
                        if (!isNaN(finalValue.replace('+', '')) && finalValue !== '∞') {
                            const numericValue = parseInt(finalValue.replace('+', ''));
                            animateCertificateCounter(statNumber, 0, numericValue, 1500);
                        } else if (finalValue === '∞') {
                            // Special animation for infinity symbol
                            statNumber.style.animation = 'pulse-infinity 2s ease-in-out infinite';
                        } else {
                            // For year values, animate from a lower year
                            if (finalValue === '2024') {
                                animateCertificateCounter(statNumber, 2020, 2024, 2000);
                            }
                        }
                    }, index * 300);
                });
                
                statsAnimated = true;
            }
        });
    }, { 
        threshold: 0.8,
        rootMargin: '0px 0px -50px 0px'
    });

    if (certificationsSection) {
        const summarySection = certificationsSection.querySelector('.certifications-summary');
        if (summarySection) {
            statsObserver.observe(summarySection);
        }
    }
}

// Animate certificate counter with enhanced easing
function animateCertificateCounter(element, start, end, duration) {
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Enhanced easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentValue = Math.floor(start + (end - start) * easeOutQuart);
        
        element.textContent = currentValue;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = end;
            // Add completion effect
            element.style.animation = 'counter-complete 0.6s ease-out';
            setTimeout(() => {
                element.style.animation = '';
            }, 600);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Touch device optimizations for certificate flips
function initCertificateTouchOptimizations() {
    // Check if device supports touch
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        const certificateCards = document.querySelectorAll('.certificate-card');
        
        certificateCards.forEach(card => {
            let touchStartTime;
            let isLongPress = false;
            
            card.addEventListener('touchstart', function(e) {
                touchStartTime = Date.now();
                isLongPress = false;
                
                // Set timeout for long press
                setTimeout(() => {
                    if (Date.now() - touchStartTime >= 500) {
                        isLongPress = true;
                        // Trigger flip on long press
                        const flipContainer = this.querySelector('.certificate-flip-container');
                        const isFlipped = flipContainer.style.transform.includes('180deg');
                        
                        if (isFlipped) {
                            flipContainer.style.transform = 'rotateY(0deg)';
                        } else {
                            flipContainer.style.transform = 'rotateY(180deg)';
                        }
                        
                        // Provide haptic feedback if available
                        if (navigator.vibrate) {
                            navigator.vibrate(50);
                        }
                    }
                }, 500);
            });
            
            card.addEventListener('touchend', function(e) {
                const touchDuration = Date.now() - touchStartTime;
                
                // If it was a quick tap (not long press), handle normally
                if (touchDuration < 500 && !isLongPress) {
                    // Normal tap behavior
                    const flipContainer = this.querySelector('.certificate-flip-container');
                    const isFlipped = flipContainer.style.transform.includes('180deg');
                    
                    if (isFlipped) {
                        flipContainer.style.transform = 'rotateY(0deg)';
                    } else {
                        flipContainer.style.transform = 'rotateY(180deg)';
                    }
                }
            });
        });
    }
}

// Initialize touch optimizations
document.addEventListener('DOMContentLoaded', function() {
    initCertificateTouchOptimizations();
});

// ===================================
// CONTACT FORM FUNCTIONALITY
// ===================================
function initContactForm() {
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const messageCounter = document.getElementById('message-counter');
    
    if (!form) return;

    // Form field validation rules
    const fields = {
        name: {
            element: document.getElementById('name'),
            error: document.getElementById('name-error'),
            validate: (value) => {
                const trimmed = value.trim();
                if (!trimmed) return 'Name is required';
                if (trimmed.length < 2) return 'Name must be at least 2 characters';
                if (trimmed.length > 100) return 'Name must be less than 100 characters';
                if (!/^[a-zA-Z\s'-]+$/.test(trimmed)) return 'Name can only contain letters, spaces, hyphens, and apostrophes';
                return null;
            }
        },
        email: {
            element: document.getElementById('email'),
            error: document.getElementById('email-error'),
            validate: (value) => {
                const trimmed = value.trim();
                if (!trimmed) return 'Email is required';
                if (trimmed.length > 254) return 'Email must be less than 254 characters';
                const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
                if (!emailRegex.test(trimmed)) return 'Please enter a valid email address';
                return null;
            }
        },
        subject: {
            element: document.getElementById('subject'),
            error: document.getElementById('subject-error'),
            validate: (value) => {
                const trimmed = value.trim();
                if (!trimmed) return 'Subject is required';
                if (trimmed.length < 3) return 'Subject must be at least 3 characters';
                if (trimmed.length > 200) return 'Subject must be less than 200 characters';
                return null;
            }
        },
        message: {
            element: document.getElementById('message'),
            error: document.getElementById('message-error'),
            validate: (value) => {
                const trimmed = value.trim();
                if (!trimmed) return 'Message is required';
                if (trimmed.length < 1) return 'Message must be at least 1 character';
                if (trimmed.length > 1000) return 'Message must be less than 1000 characters';
                return null;
            }
        }
    };

    // Initialize character counter for message field
    updateMessageCounter();

    // Real-time validation and input handling
    Object.keys(fields).forEach(fieldName => {
        const field = fields[fieldName];
        
        // Real-time validation on blur
        field.element.addEventListener('blur', function() {
            validateField(fieldName);
        });

        // Clear error state and provide real-time feedback on input
        field.element.addEventListener('input', function() {
            // Clear error state when user starts typing
            if (field.element.parentElement.classList.contains('error')) {
                clearFieldError(fieldName);
            }
            
            // Update character counter for message field
            if (fieldName === 'message') {
                updateMessageCounter();
            }
            
            // Provide real-time validation for email field
            if (fieldName === 'email' && this.value.trim()) {
                debounceValidation(fieldName, 500);
            }
        });

        // Prevent invalid characters for name field
        if (fieldName === 'name') {
            field.element.addEventListener('keypress', function(e) {
                const char = String.fromCharCode(e.which);
                if (!/[a-zA-Z\s'-]/.test(char)) {
                    e.preventDefault();
                }
            });
        }
    });

    // Debounced validation for real-time feedback
    const debounceValidation = debounce((fieldName, delay = 300) => {
        const field = fields[fieldName];
        const value = field.element.value;
        const error = field.validate(value);
        
        if (error && value.trim()) {
            showFieldError(fieldName, error);
        } else if (!error) {
            clearFieldError(fieldName);
        }
    }, 300);

    // Form submission with enhanced validation
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        let isValid = true;
        let firstErrorField = null;
        
        Object.keys(fields).forEach(fieldName => {
            if (!validateField(fieldName)) {
                isValid = false;
                if (!firstErrorField) {
                    firstErrorField = fields[fieldName].element;
                }
            }
        });

        if (isValid) {
            submitForm();
        } else {
            showFormStatus('Please correct the errors above.', 'error');
            // Focus on first error field for accessibility
            if (firstErrorField) {
                firstErrorField.focus();
            }
        }
    });

    // Enhanced field validation with visual feedback
    function validateField(fieldName) {
        const field = fields[fieldName];
        const value = field.element.value;
        const error = field.validate(value);

        if (error) {
            showFieldError(fieldName, error);
            return false;
        } else {
            clearFieldError(fieldName);
            return true;
        }
    }

    // Show field error with enhanced visual feedback
    function showFieldError(fieldName, message) {
        const field = fields[fieldName];
        const formGroup = field.element.parentElement;
        
        formGroup.classList.add('error');
        field.error.textContent = message;
        field.error.classList.add('show');
        
        // Add shake animation for immediate feedback
        field.element.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            field.element.style.animation = '';
        }, 500);
    }

    // Clear field error with smooth transition
    function clearFieldError(fieldName) {
        const field = fields[fieldName];
        const formGroup = field.element.parentElement;
        
        formGroup.classList.remove('error');
        field.error.textContent = '';
        field.error.classList.remove('show');
    }

    // Update message character counter
    function updateMessageCounter() {
        const messageField = fields.message.element;
        const currentLength = messageField.value.length;
        const maxLength = 1000;
        
        messageCounter.textContent = `${currentLength}/${maxLength} characters`;
        
        // Update counter styling based on character count
        messageCounter.classList.remove('warning', 'error');
        if (currentLength > maxLength * 0.9) {
            messageCounter.classList.add('warning');
        }
        if (currentLength > maxLength) {
            messageCounter.classList.add('error');
        }
    }

    // Enhanced form submission with comprehensive error handling
    function submitForm() {
        const submitButton = form.querySelector('button[type="submit"]');
        const btnText = submitButton.querySelector('.btn-text');
        const btnLoading = submitButton.querySelector('.btn-loading');
        
        // Show loading state with visual feedback
        submitButton.disabled = true;
        submitButton.classList.add('loading');
        form.classList.add('submitting');
        
        // Collect and validate form data
        const formData = {
            name: fields.name.element.value.trim(),
            email: fields.email.element.value.trim(),
            subject: fields.subject.element.value.trim(),
            message: fields.message.element.value.trim(),
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            referrer: document.referrer || 'direct'
        };

        // Show initial loading message
        showFormStatus('Sending message...', 'loading');

        const emailParams = {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            timestamp: formData.timestamp,
            user_agent: formData.userAgent
        };

        function openMailtoFallback() {
            try {
                const recipient = 'sheikalaudeenk04@gmail.com';
                const subject = encodeURIComponent(`[Portfolio Contact] ${formData.subject}`);
                const bodyLines = [
                    `Name: ${formData.name}`,
                    `Email: ${formData.email}`,
                    `Subject: ${formData.subject}`,
                    '',
                    formData.message,
                    '',
                    `---`,
                    `Sent from portfolio contact form on ${window.location.hostname} at ${formData.timestamp}`
                ];
                const body = encodeURIComponent(bodyLines.join('\n'));
                const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`;
                window.location.href = mailtoLink;
                handleSubmissionSuccess(formData);
            } catch (err) {
                console.error('Failed to open mail client fallback:', err);
                handleSubmissionError('Unable to send message via EmailJS or mail client.');
            }
        }

        if (window.emailjs && EMAILJS_CONFIG.userID && EMAILJS_CONFIG.serviceID && EMAILJS_CONFIG.templateID) {
            emailjs.send(EMAILJS_CONFIG.serviceID, EMAILJS_CONFIG.templateID, {
                from_name: formData.name,
                from_email: formData.email,
                subject: formData.subject,
                message: formData.message,
                reply_to: formData.email,
                to_email: 'sheikalaudeenk04@gmail.com',
                timestamp: formData.timestamp,
                user_agent: formData.userAgent,
                referrer: formData.referrer
            }).then(() => {
                handleSubmissionSuccess(formData);
            }).catch((err) => {
                console.error('EmailJS send failed, falling back to mail client:', err);
                openMailtoFallback();
            });
            return;
        }

        openMailtoFallback();
    }

    // Handle successful form submission
    function handleSubmissionSuccess(formData) {
        const submitButton = form.querySelector('button[type="submit"]');
        
        // Reset button state
        submitButton.disabled = false;
        submitButton.classList.remove('loading');
        form.classList.remove('submitting');

        // Show success message with personalization
        const userName = formData.name.split(' ')[0]; // First name
        showFormStatus(
            `Thank you, ${userName}! Your message has been sent successfully. I'll get back to you within 24 hours.`, 
            'success'
        );
        
        // Reset form with smooth animation
        resetFormWithAnimation();
        
        // Log successful submission for analytics
        console.log('Form submitted successfully:', {
            timestamp: formData.timestamp,
            fields: Object.keys(formData).filter(key => key !== 'userAgent' && key !== 'referrer')
        });

        // Optional: Track form submission event
        if (typeof gtag !== 'undefined') {
            gtag('event', 'form_submit', {
                event_category: 'Contact',
                event_label: 'Contact Form',
                value: 1
            });
        }
    }

    // Handle form submission errors
    function handleSubmissionError(errorMessage) {
        const submitButton = form.querySelector('button[type="submit"]');
        
        // Reset button state
        submitButton.disabled = false;
        submitButton.classList.remove('loading');
        form.classList.remove('submitting');

        // Show error message with retry option
        showFormStatus(
            `${errorMessage} Please check your connection and try again.`, 
            'error'
        );

        // Add retry button to form status
        setTimeout(() => {
            const retryButton = document.createElement('button');
            retryButton.type = 'button';
            retryButton.className = 'btn btn-outline btn-sm';
            retryButton.textContent = 'Retry';
            retryButton.style.marginTop = 'var(--spacing-sm)';
            
            retryButton.addEventListener('click', () => {
                formStatus.innerHTML = '';
                formStatus.classList.remove('show');
                submitForm();
            });
            
            if (formStatus.classList.contains('show')) {
                formStatus.appendChild(retryButton);
            }
        }, 1000);

        // Log error for debugging
        console.error('Form submission failed:', errorMessage);
    }

    // Reset form with enhanced animation and state management
    function resetFormWithAnimation() {
        // Clear form fields with staggered animation
        const formElements = form.querySelectorAll('input, textarea');
        formElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.transition = 'all 0.3s ease-out';
                element.style.transform = 'scale(0.98)';
                element.style.opacity = '0.7';
                
                setTimeout(() => {
                    element.value = '';
                    element.style.transform = 'scale(1)';
                    element.style.opacity = '1';
                }, 150);
            }, index * 100);
        });

        // Reset character counter
        setTimeout(() => {
            updateMessageCounter();
        }, 500);
        
        // Clear any remaining error states
        Object.keys(fields).forEach(fieldName => {
            clearFieldError(fieldName);
        });
        
        // Add success animation to form
        setTimeout(() => {
            form.style.animation = 'success-pulse 0.6s ease-out';
            setTimeout(() => {
                form.style.animation = '';
            }, 600);
        }, 800);

        // Focus on first field for better UX
        setTimeout(() => {
            fields.name.element.focus();
        }, 1200);
    }

    // Enhanced form status display with loading state
    function showFormStatus(message, type) {
        formStatus.innerHTML = ''; // Clear any existing content
        formStatus.textContent = message;
        formStatus.className = `form-status ${type} show`;
        
        // Add loading spinner for loading state
        if (type === 'loading') {
            const spinner = document.createElement('div');
            spinner.className = 'loading-spinner';
            spinner.innerHTML = '⏳';
            spinner.style.marginRight = 'var(--spacing-sm)';
            formStatus.insertBefore(spinner, formStatus.firstChild);
        }
        
        // Auto-hide status based on type
        if (type !== 'loading') {
            const hideDelay = type === 'success' ? 6000 : 10000;
            setTimeout(() => {
                if (formStatus.classList.contains('show')) {
                    formStatus.classList.remove('show');
                }
            }, hideDelay);
        }
    }

    // Prevent form submission on Enter key in input fields (except textarea)
    form.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.type !== 'submit') {
            e.preventDefault();
            // Move to next field or submit if on last field
            const formElements = Array.from(form.querySelectorAll('input, textarea, button'));
            const currentIndex = formElements.indexOf(e.target);
            if (currentIndex < formElements.length - 1) {
                formElements[currentIndex + 1].focus();
            }
        }
    });
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Throttle function for performance optimization
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Debounce function for performance optimization
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// ===================================
// PERFORMANCE OPTIMIZATIONS
// ===================================

// Optimize scroll events with throttling
const optimizedScrollHandler = throttle(function() {
    // Any scroll-based functionality can be added here
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// ===================================
// ACCESSIBILITY ENHANCEMENTS
// ===================================

// Keyboard navigation for mobile menu
document.addEventListener('keydown', function(e) {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    
    // Close mobile menu with Escape key
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
        mobileMenu.focus();
    }
});

// Focus management for form validation
document.addEventListener('invalid', function(e) {
    e.preventDefault();
    const firstInvalidField = document.querySelector('.form-group.error input, .form-group.error textarea');
    if (firstInvalidField) {
        firstInvalidField.focus();
    }
}, true);

// ===================================
// BROWSER COMPATIBILITY
// ===================================

// Intersection Observer polyfill fallback
if (!('IntersectionObserver' in window)) {
    // Fallback for older browsers - immediately show all animated elements
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach(element => {
        element.classList.add('visible');
    });
    
    // Animate skill bars immediately
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
    });
}

// ===================================
// PROJECT INTERACTIONS FUNCTIONALITY
// ===================================
function initProjectsInteractions() {
    const projectCards = document.querySelectorAll('.project-card');
    const projectsGrid = document.querySelector('.projects-grid');
    const projectsSection = document.getElementById('projects');
    
    if (!projectCards.length) return;
    
    console.log('Initializing project interactions...');
    
    // Enhanced hover effects for project cards
    projectCards.forEach((card, index) => {
        const projectImage = card.querySelector('.project-image img');
        const projectOverlay = card.querySelector('.project-overlay');
        const projectLinks = card.querySelectorAll('.project-link');
        const projectTechTags = card.querySelectorAll('.project-tech-tag');
        const projectStatus = card.querySelector('.project-status');
        const projectTitle = card.querySelector('.project-title');
        
        // Enhanced hover entrance animation
        card.addEventListener('mouseenter', function() {
            // Add staggered animation to project links
            projectLinks.forEach((link, linkIndex) => {
                link.style.transform = 'translateY(20px)';
                link.style.opacity = '0';
                
                setTimeout(() => {
                    link.style.transition = 'all 0.3s ease-out';
                    link.style.transform = 'translateY(0)';
                    link.style.opacity = '1';
                }, linkIndex * 100);
            });
            
            // Animate tech tags with wave effect
            projectTechTags.forEach((tag, tagIndex) => {
                setTimeout(() => {
                    tag.style.transform = 'translateY(-3px) scale(1.05)';
                    tag.style.background = 'var(--accent-color)';
                    tag.style.color = 'white';
                    tag.style.boxShadow = '0 4px 12px rgba(245, 158, 11, 0.3)';
                }, tagIndex * 50);
            });
            
            // Enhance project status badge
            if (projectStatus) {
                projectStatus.style.transform = 'scale(1.1) rotate(2deg)';
                projectStatus.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
            }
            
            // Add subtle title animation
            if (projectTitle) {
                projectTitle.style.transform = 'translateX(5px)';
                projectTitle.style.color = 'var(--primary-color)';
            }
        });
        
        // Reset animations on mouse leave
        card.addEventListener('mouseleave', function() {
            // Reset project links
            projectLinks.forEach(link => {
                link.style.transform = '';
                link.style.opacity = '';
                link.style.transition = '';
            });
            
            // Reset tech tags
            projectTechTags.forEach(tag => {
                tag.style.transform = '';
                tag.style.background = '';
                tag.style.color = '';
                tag.style.boxShadow = '';
            });
            
            // Reset project status
            if (projectStatus) {
                projectStatus.style.transform = '';
                projectStatus.style.boxShadow = '';
            }
            
            // Reset title
            if (projectTitle) {
                projectTitle.style.transform = '';
                projectTitle.style.color = '';
            }
        });
        
        // Add click interaction for project cards
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on links
            if (e.target.closest('.project-link')) return;
            
            // Create ripple effect
            createProjectRipple(this, e);
            
            // Log interaction for analytics
            const projectTitle = this.querySelector('.project-title').textContent;
            console.log(`Project card clicked: ${projectTitle}`);
            
            // Optional: Add project details modal or navigation
            // This could be expanded to show more project details
        });
        
        // Enhanced tech tag interactions
        projectTechTags.forEach(tag => {
            tag.addEventListener('click', function(e) {
                e.stopPropagation();
                const techName = this.textContent.trim();
                
                // Highlight all instances of the same technology
                highlightTechnology(techName);
                
                // Create tech tag ripple effect
                createTechTagRipple(this, e);
                
                console.log(`Technology clicked: ${techName}`);
            });
        });
    });
    
    // Intersection observer for project cards animation
    const projectObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered entrance animation
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all project cards
    projectCards.forEach(card => {
        // Set initial state for animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        
        projectObserver.observe(card);
    });
    
    // Optional: Project filtering functionality
    initProjectFiltering();
    
    console.log(`Project interactions initialized for ${projectCards.length} cards`);
}

// Create ripple effect for project card clicks
function createProjectRipple(element, event) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(37, 99, 235, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: project-ripple 0.8s ease-out;
        pointer-events: none;
        z-index: 10;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 800);
}

// Create ripple effect for tech tag clicks
function createTechTagRipple(element, event) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(245, 158, 11, 0.4);
        border-radius: 50%;
        transform: scale(0);
        animation: tech-ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 10;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Highlight technology across all project cards
function highlightTechnology(techName) {
    const allTechTags = document.querySelectorAll('.project-tech-tag');
    
    // Reset all tags first
    allTechTags.forEach(tag => {
        tag.style.background = '';
        tag.style.color = '';
        tag.style.transform = '';
        tag.style.boxShadow = '';
    });
    
    // Highlight matching tags
    allTechTags.forEach(tag => {
        if (tag.textContent.trim().toLowerCase() === techName.toLowerCase()) {
            tag.style.background = 'var(--accent-color)';
            tag.style.color = 'white';
            tag.style.transform = 'scale(1.1)';
            tag.style.boxShadow = '0 4px 12px rgba(245, 158, 11, 0.4)';
        }
    });
    
    // Reset highlighting after 3 seconds
    setTimeout(() => {
        allTechTags.forEach(tag => {
            tag.style.background = '';
            tag.style.color = '';
            tag.style.transform = '';
            tag.style.boxShadow = '';
        });
    }, 3000);
}

// Optional project filtering functionality
function initProjectFiltering() {
    const projectCards = document.querySelectorAll('.project-card');
    const categories = new Set();
    
    // Extract categories from project cards
    projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (category) {
            categories.add(category);
        }
    });
    
    // If we have categories, we could add filter buttons
    // This is optional functionality that could be expanded
    if (categories.size > 1) {
        console.log('Available project categories:', Array.from(categories));
        
        // Optional: Create filter buttons dynamically
        // This could be implemented if the user wants filtering
    }
}

// ===================================
// GRADIENT TEXT FUNCTIONALITY
// ===================================
function initGradientText() {
    const heroName = document.querySelector('.hero-name');
    
    if (heroName) {
        // Add hover effect to pause animation
        heroName.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
        });
        
        heroName.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
        });
        
        console.log('Gradient text effect initialized');
    }
}

// Console message for developers
console.log('🚀 Portfolio website loaded successfully!');
console.log('💡 Built with vanilla HTML, CSS, and JavaScript');
console.log('📱 Fully responsive and accessible');
console.log('⚡ Optimized for performance');

// ===================================
// EXPERIENCE CARDS ANIMATION
// ===================================
function initExperienceAnimation() {
    const experienceCards = document.querySelectorAll('.experience-card');
    const experienceSection = document.getElementById('experience');
    let experienceAnimated = false;

    // Enhanced intersection observer for experience section
    const experienceObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !experienceAnimated) {
                // Animate experience cards with stagger
                animateExperienceCards();
                experienceAnimated = true;
            }
        });
    }, { 
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    });

    if (experienceSection) {
        experienceObserver.observe(experienceSection);
    }

    // Animate experience cards with staggered timing
    function animateExperienceCards() {
        experienceCards.forEach((card, index) => {
            setTimeout(() => {
                // Add main visibility class
                card.classList.add('visible');
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
                
                // Animate type badges with bounce effect
                const typeBadge = card.querySelector('.type-badge');
                if (typeBadge) {
                    typeBadge.style.transform = 'scale(0)';
                    typeBadge.style.transition = 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                    
                    setTimeout(() => {
                        typeBadge.style.transform = 'scale(1)';
                    }, 200);
                }
                
            }, index * 200);
        });
    }

    // Individual experience card observers for scroll-triggered re-animation
    const cardObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { 
        threshold: 0.4,
        rootMargin: '0px 0px -50px 0px'
    });

    experienceCards.forEach(card => {
        cardObserver.observe(card);
    });

    console.log(`Experience animation initialized for ${experienceCards.length} cards`);
}

// ===================================
// FOOTER INTERACTIONS FUNCTIONALITY
// ===================================
function initFooterInteractions() {
    console.log('Initializing footer interactions...');
    
    // Initialize social media link interactions
    initSocialMediaLinks();
    
    // Initialize footer navigation links
    initFooterNavigation();
    
    // Initialize footer contact links
    initFooterContactLinks();
    
    // Initialize footer animations
    initFooterAnimations();
    
    console.log('Footer interactions initialized successfully');
}

// Social Media Links with Enhanced Interactions
function initSocialMediaLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        // Add enhanced hover effects
        link.addEventListener('mouseenter', function() {
            // Add ripple effect
            createSocialRippleEffect(this);
            
            // Add subtle shake animation for attention
            this.style.animation = 'socialHover 0.6s ease-in-out';
        });
        
        link.addEventListener('mouseleave', function() {
            // Reset animation
            this.style.animation = '';
        });
        
        // Add click tracking and analytics (optional)
        link.addEventListener('click', function(e) {
            const platform = this.classList[1]?.replace('-link', '') || 'unknown';
            console.log(`Social media click: ${platform}`);
            
            // Add click feedback animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Ensure external links open in new tab with proper security
            if (this.getAttribute('target') === '_blank') {
                // Additional security check
                if (!this.getAttribute('rel')?.includes('noopener')) {
                    this.setAttribute('rel', 'noopener noreferrer');
                }
            }
        });
        
        // Add keyboard navigation support
        link.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Create ripple effect for social media links
function createSocialRippleEffect(element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.transform = 'translate(-50%, -50%) scale(0)';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.3)';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'socialRipple 0.6s ease-out';
    
    // Ensure element has relative positioning
    const originalPosition = element.style.position;
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
        element.style.position = originalPosition;
    }, 600);
}

// Footer Navigation Links
function initFooterNavigation() {
    const footerNavLinks = document.querySelectorAll('.footer-nav-link');
    
    footerNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Smooth scroll to section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Add visual feedback
                this.style.color = 'var(--primary-color)';
                setTimeout(() => {
                    this.style.color = '';
                }, 1000);
                
                // Update URL without triggering page reload
                history.pushState(null, null, targetId);
            }
        });
        
        // Add hover sound effect (optional - can be enabled if desired)
        link.addEventListener('mouseenter', function() {
            // Optional: Add subtle sound effect
            // playHoverSound();
        });
    });
}

// Footer Contact Links
function initFooterContactLinks() {
    const contactLinks = document.querySelectorAll('.footer-contact-info .contact-link');
    
    contactLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Handle different types of contact links
            if (href.startsWith('mailto:')) {
                // Email link - add confirmation
                const email = href.replace('mailto:', '');
                console.log(`Opening email client for: ${email}`);
                
                // Optional: Show toast notification
                showToastNotification(`Opening email client...`, 'info');
                
            } else if (href.startsWith('tel:')) {
                // Phone link - add confirmation for desktop
                const phone = href.replace('tel:', '');
                console.log(`Initiating call to: ${phone}`);
                
                // On desktop, show copy-to-clipboard option
                if (!isMobileDevice()) {
                    e.preventDefault();
                    copyToClipboard(phone);
                    showToastNotification(`Phone number copied: ${phone}`, 'success');
                }
            }
        });
    });
}

// Footer Animations
function initFooterAnimations() {
    const footer = document.querySelector('.footer');
    const footerElements = footer.querySelectorAll('.footer-info, .footer-navigation, .footer-social');
    
    // Intersection observer for footer animation
    const footerObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate footer elements with stagger
                footerElements.forEach((element, index) => {
                    setTimeout(() => {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                        element.classList.add('footer-animated');
                    }, index * 200);
                });
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });
    
    if (footer) {
        // Set initial state
        footerElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'all 0.6s ease-out';
        });
        
        footerObserver.observe(footer);
    }
    
    // Add parallax effect to footer (subtle)
    window.addEventListener('scroll', function() {
        if (footer) {
            const scrolled = window.pageYOffset;
            const footerTop = footer.offsetTop;
            const windowHeight = window.innerHeight;
            
            // Only apply parallax when footer is visible
            if (scrolled + windowHeight > footerTop) {
                const parallaxSpeed = 0.5;
                const yPos = -(scrolled - footerTop) * parallaxSpeed;
                footer.style.transform = `translateY(${yPos}px)`;
            }
        }
    });
}

// Utility Functions for Footer
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        // Use modern clipboard API
        navigator.clipboard.writeText(text);
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
    }
}

function showToastNotification(message, type = 'info') {
    // Create toast notification element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    // Style the toast
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--background-dark);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        border-left: 4px solid var(--primary-color);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease-out;
        font-size: 14px;
        max-width: 300px;
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Add CSS animations for footer interactions
const footerStyles = document.createElement('style');
footerStyles.textContent = `
    @keyframes socialHover {
        0%, 100% { transform: translateY(0); }
        25% { transform: translateY(-2px) rotate(1deg); }
        75% { transform: translateY(-2px) rotate(-1deg); }
    }
    
    @keyframes socialRipple {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
    }
    
    .footer-animated {
        animation: fadeInUp 0.6s ease-out;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(footerStyles);