// Rotating text functionality
const rotatingTextElement = document.querySelector('.rotating-text');
if (rotatingTextElement) {
    const words = JSON.parse(rotatingTextElement.dataset.words);
    let currentIndex = 0;

    function rotateText() {
        rotatingTextElement.setAttribute('data-current', words[currentIndex]);
        currentIndex = (currentIndex + 1) % words.length;
    }

    // Set initial word
    rotateText();

    // Rotate every 2 seconds
    setInterval(rotateText, 2000);
}

// Theme toggle functionality
const themeToggle = document.querySelector('.theme-toggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to dark
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.classList.toggle('dark', currentTheme === 'dark');

themeToggle?.addEventListener('click', () => {
    const isDark = htmlElement.classList.contains('dark');
    htmlElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// Form submission handling
const ctaForm = document.querySelector('.cta-form');
if (ctaForm) {
    ctaForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const emailInput = ctaForm.querySelector('input[type="email"]');
        const submitButton = ctaForm.querySelector('button[type="submit"]');
        const email = emailInput.value;

        // Disable form during submission
        submitButton.disabled = true;
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Submitting...';

        try {
            // Here you would typically send to your backend
            // await fetch('/api/waitlist', { method: 'POST', body: JSON.stringify({ email }) });

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Show success state
            submitButton.textContent = 'Added to waitlist!';
            emailInput.value = '';

            // Reset after 3 seconds
            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 3000);
        } catch (error) {
            console.error('Error submitting form:', error);
            submitButton.textContent = 'Error - Try again';
            submitButton.disabled = false;
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Code tab switching (for future multiple code examples)
const codeTabs = document.querySelectorAll('.code-tab');
codeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        codeTabs.forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');

        // Here you would typically switch the code content
        // For now, we only have one code example
    });
});

// Code copy functionality
const copyButton = document.querySelector('.code-copy');
if (copyButton) {
    copyButton.addEventListener('click', async () => {
        const codeContent = document.querySelector('.code-content code');
        if (codeContent) {
            try {
                // Get text content without HTML tags
                const text = codeContent.textContent;
                await navigator.clipboard.writeText(text);

                // Show success state
                const originalText = copyButton.textContent;
                copyButton.textContent = 'Copied!';
                copyButton.style.background = 'hsl(var(--accent-cyan) / 0.1)';
                copyButton.style.color = 'hsl(var(--accent-cyan))';
                copyButton.style.borderColor = 'hsl(var(--accent-cyan) / 0.3)';

                // Reset after 2 seconds
                setTimeout(() => {
                    copyButton.textContent = originalText;
                    copyButton.style.background = '';
                    copyButton.style.color = '';
                    copyButton.style.borderColor = '';
                }, 2000);
            } catch (err) {
                console.error('Failed to copy code:', err);
            }
        }
    });
}

// Animated stat counters
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        // Format based on the stat type
        const text = element.textContent;
        if (text.includes('%')) {
            element.textContent = current.toFixed(1) + '%';
        } else if (text.includes('ms')) {
            element.textContent = '<' + Math.floor(current) + 'ms';
        } else {
            element.textContent = current.toFixed(1) + '%';
        }
    }, 16);
}

// Trigger stat animations when visible
const statsObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statValues = entry.target.querySelectorAll('.stat-value');
                statValues.forEach(stat => {
                    const text = stat.textContent;
                    if (text.includes('3.5')) {
                        // Animate 3.5x traffic increase
                        let current = 0;
                        const timer = setInterval(() => {
                            current += 0.1;
                            stat.textContent = current.toFixed(1) + 'x';
                            if (current >= 3.5) {
                                stat.textContent = '3.5x';
                                clearInterval(timer);
                            }
                        }, 30);
                    } else if (text.includes('87')) {
                        animateCounter(stat, 87, 1500);
                    } else if (text.includes('24/7')) {
                        // No animation for 24/7
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.3 }
);

const statsGrid = document.querySelector('.stats-grid');
if (statsGrid) {
    statsObserver.observe(statsGrid);
}

// Add intersection observer for subtle animations (optional)
if ('IntersectionObserver' in window) {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards and steps with subtle fade-in
    const animatedElements = document.querySelectorAll('.feature-card, .step');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// 3D Tilt effect for feature cards
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-4px)
            translateZ(10px)
            scale3d(1.02, 1.02, 1.02)
        `;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// 3D Tilt effect for code preview
const codePreview = document.querySelector('.code-preview');
if (codePreview) {
    codePreview.addEventListener('mousemove', (e) => {
        const rect = codePreview.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 40; // Gentler effect
        const rotateY = (centerX - x) / 40;

        codePreview.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-2px)
            scale(1.01)
        `;
    });

    codePreview.addEventListener('mouseleave', () => {
        codePreview.style.transform = '';
    });
}

// 3D Tilt effect for CTA card
const ctaCard = document.querySelector('.cta-card');
if (ctaCard) {
    ctaCard.addEventListener('mousemove', (e) => {
        const rect = ctaCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 30;
        const rotateY = (centerX - x) / 30;

        ctaCard.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale3d(1.01, 1.01, 1.01)
        `;
    });

    ctaCard.addEventListener('mouseleave', () => {
        ctaCard.style.transform = '';
    });
}

// Enhanced animated gradient blobs that follow mouse
let mouseX = 0;
let mouseY = 0;
let currentX = 0;
let currentY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
});

function animateGradientBlobs() {
    // Smooth interpolation for gradual movement
    currentX += (mouseX - currentX) * 0.03;
    currentY += (mouseY - currentY) * 0.03;

    // Get all gradient blob elements
    const blobs = document.querySelectorAll('.gradient-blob');

    blobs.forEach((blob, index) => {
        // Different movement intensity for each blob
        const intensity = (index + 1) * 20;
        const moveX = (currentX - 0.5) * intensity;
        const moveY = (currentY - 0.5) * intensity;

        // Apply parallax effect
        blob.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    requestAnimationFrame(animateGradientBlobs);
}

// Start the blob animation
animateGradientBlobs();

// Create floating particles
function createParticles() {
    const particleCount = 20;
    const container = document.body;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Random starting position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.bottom = '-10px';

        // Random size variation
        const size = Math.random() * 4 + 2; // 2-6px
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        // Random opacity
        const opacity = Math.random() * 0.3 + 0.1; // 0.1-0.4
        particle.style.opacity = opacity;

        // Random animation duration
        const duration = Math.random() * 15 + 15; // 15-30s
        particle.style.animationDuration = duration + 's';

        // Random delay
        const delay = Math.random() * 5;
        particle.style.animationDelay = -delay + 's';

        container.appendChild(particle);
    }
}

// Create particles on load
createParticles();

console.log('HiCAP - AI Infrastructure Platform loaded ⚡');
