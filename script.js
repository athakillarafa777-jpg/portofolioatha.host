
// MARVEL THEMED PORTFOLIO - ATHAKILLA
// JavaScript for Interactive Features
// ============================================

// ============================================
// LOADER
// ============================================

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 2000);
});

// ============================================
// IMAGE UPLOAD & DRAG & DROP FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const heroImage = document.getElementById('hero-image');
    const aboutImage = document.getElementById('about-image');
    const heroImageInput = document.getElementById('hero-image-input');
    const aboutImageInput = document.getElementById('about-image-input');
    const heroImageFrame = document.getElementById('hero-image-frame');
    const aboutImageFrame = document.getElementById('about-image-frame');
    
    // Function to display uploaded image
    const displayImage = (file, imgElement, frameElement) => {
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imgElement.src = e.target.result;
                imgElement.style.display = 'block';
                
                // Save to localStorage
                localStorage.setItem(frameElement.id + '_image', e.target.result);
            };
            reader.readAsDataURL(file);
        }
    };
    
    // Load saved images from localStorage
    const loadSavedImages = () => {
        const heroSaved = localStorage.getItem('hero-image-frame_image');
        const aboutSaved = localStorage.getItem('about-image-frame_image');
        
        if (heroSaved && heroImage) {
            heroImage.src = heroSaved;
            heroImage.style.display = 'block';
        }
        
        if (aboutSaved && aboutImage) {
            aboutImage.src = aboutSaved;
            aboutImage.style.display = 'block';
        }
    };
    
    // Load saved images on page load
    loadSavedImages();
    
    // Click to upload
    if (heroImageFrame && heroImageInput) {
        heroImageFrame.addEventListener('click', () => {
            heroImageInput.click();
        });
        
        heroImageInput.addEventListener('change', (e) => {
            displayImage(e.target.files[0], heroImage, heroImageFrame);
        });
    }
    
    if (aboutImageFrame && aboutImageInput) {
        aboutImageFrame.addEventListener('click', () => {
            aboutImageInput.click();
        });
        
        aboutImageInput.addEventListener('change', (e) => {
            displayImage(e.target.files[0], aboutImage, aboutImageFrame);
        });
    }
    
    // Drag and Drop functionality
    const setupDragAndDrop = (frameElement, imgElement) => {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            frameElement.addEventListener(eventName, preventDefaults, false);
        });
        
        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        ['dragenter', 'dragover'].forEach(eventName => {
            frameElement.addEventListener(eventName, () => {
                frameElement.classList.add('drag-over');
            }, false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            frameElement.addEventListener(eventName, () => {
                frameElement.classList.remove('drag-over');
            }, false);
        });
        
        frameElement.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;
            
            if (files.length > 0) {
                displayImage(files[0], imgElement, frameElement);
            }
        }, false);
    };
    
    // Setup drag and drop for both frames
    if (heroImageFrame && heroImage) {
        setupDragAndDrop(heroImageFrame, heroImage);
    }
    
    if (aboutImageFrame && aboutImage) {
        setupDragAndDrop(aboutImageFrame, aboutImage);
    }
    
    // Try to load images from common file names automatically
    const possibleImageNames = [
        'photo.jpg', 'photo.jpeg', 'photo.png', 'photo.webp',
        'foto.jpg', 'foto.jpeg', 'foto.png',
        'image.jpg', 'image.jpeg', 'image.png',
        'atha.jpg', 'atha.jpeg', 'atha.png',
        'athakilla.jpg', 'athakilla.jpeg', 'athakilla.png',
        'IMG.jpg', 'IMG.jpeg', 'IMG.png',
        'DSC.jpg', 'DSC.jpeg', 'DSC.png'
    ];
    
    const tryLoadImage = (imgElement, possibleNames, index = 0) => {
        if (index >= possibleNames.length) {
            return;
        }
        
        const testImg = new Image();
        testImg.onload = () => {
            imgElement.src = possibleNames[index];
            imgElement.style.display = 'block';
        };
        testImg.onerror = () => {
            tryLoadImage(imgElement, possibleNames, index + 1);
        };
        testImg.src = possibleNames[index];
    };
    
    // Try loading images automatically for both
    if (heroImage) {
        // First check if image already loaded
        if (!heroImage.complete || heroImage.naturalHeight === 0) {
            tryLoadImage(heroImage, possibleImageNames);
        }
    }
    
    if (aboutImage) {
        // First check if image already loaded
        if (!aboutImage.complete || aboutImage.naturalHeight === 0) {
            tryLoadImage(aboutImage, possibleImageNames);
        }
    }
});

// ============================================
// NAVIGATION
// ============================================

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// ANIMATION ON SCROLL
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.skill-card, .project-card, .about-content, .contact-content');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ============================================
// STATISTICS COUNTER
// ============================================

const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
};

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        statObserver.observe(stat);
    });
});

// ============================================
// SKILL BARS ANIMATION
// ============================================

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const width = entry.target.getAttribute('data-width');
            setTimeout(() => {
                entry.target.style.width = width + '%';
                entry.target.classList.add('animated');
            }, 200);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
});

// ============================================
// HERO IMAGE PARALLAX EFFECT
// ============================================

const heroImage = document.getElementById('hero-image');
if (heroImage) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        if (scrolled < window.innerHeight) {
            heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
    });
}

// ============================================
// CONTACT FORM HANDLING
// ============================================

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #ED1D24 0%, #0066CC 100%);
            color: white;
            padding: 1.5rem 2rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(237, 29, 36, 0.5);
            z-index: 10000;
            animation: slideInRight 0.5s ease;
            max-width: 400px;
        `;
        successMessage.innerHTML = `
            <h3 style="margin-bottom: 0.5rem; font-family: 'Bebas Neue', cursive; letter-spacing: 0.1em;">
                Message Sent! 🚀
            </h3>
            <p style="margin: 0;">Terima kasih ${name}, pesan Anda telah dikirim!</p>
        `;
        
        document.body.appendChild(successMessage);
        
        // Reset form
        contactForm.reset();
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                successMessage.remove();
            }, 500);
        }, 5000);
        
        // Add animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    });
}

// ============================================
// PARTICLE EFFECT FOR HERO BACKGROUND
// ============================================

const createParticles = () => {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: ${Math.random() > 0.5 ? 'rgba(237, 29, 36, 0.6)' : 'rgba(0, 102, 204, 0.6)'};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatParticle ${Math.random() * 10 + 10}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
        `;
        particlesContainer.appendChild(particle);
    }
    
    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.3;
            }
            25% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.2);
                opacity: 0.6;
            }
            50% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0.8);
                opacity: 0.4;
            }
            75% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.1);
                opacity: 0.5;
            }
        }
    `;
    document.head.appendChild(style);
};

document.addEventListener('DOMContentLoaded', createParticles);

// ============================================
// TYPING EFFECT FOR HERO TITLE (Optional Enhancement)
// ============================================

const typeWriter = (element, text, speed = 100) => {
    let i = 0;
    element.textContent = '';
    
    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };
    
    type();
};

// ============================================
// ACTIVE NAVIGATION LINK HIGHLIGHTING
// ============================================

const updateActiveNavLink = () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
};

window.addEventListener('scroll', updateActiveNavLink);

// ============================================
// CURSOR EFFECT (Optional Enhancement)
// ============================================

const createCustomCursor = () => {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid #ED1D24;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 10000;
        transition: transform 0.1s ease;
        display: none;
    `;
    document.body.appendChild(cursor);
    
    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    cursorFollower.style.cssText = `
        width: 8px;
        height: 8px;
        background: #ED1D24;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 10001;
        transition: transform 0.15s ease;
        display: none;
    `;
    document.body.appendChild(cursorFollower);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        cursor.style.display = 'block';
        
        setTimeout(() => {
            cursorFollower.style.left = e.clientX - 4 + 'px';
            cursorFollower.style.top = e.clientY - 4 + 'px';
            cursorFollower.style.display = 'block';
        }, 50);
    });
    
    // Hide cursor on mobile
    if (window.innerWidth <= 968) {
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
    }
};

// Uncomment to enable custom cursor
// document.addEventListener('DOMContentLoaded', createCustomCursor);

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Throttle function for scroll events
const throttle = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Apply throttling to scroll events
const throttledScroll = throttle(() => {
    updateActiveNavLink();
    if (heroImage) {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        if (scrolled < window.innerHeight) {
            heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
    }
}, 10);

window.addEventListener('scroll', throttledScroll);

// ============================================
// CONSOLE MESSAGE
// ============================================

console.log('%c🚀 ATHAKILLA PORTFOLIO', 'color: #ED1D24; font-size: 20px; font-weight: bold;');
console.log('%cMade with Marvel inspiration!', 'color: #0066CC; font-size: 14px;');
console.log('%cReady to create something amazing?', 'color: #FFD700; font-size: 12px;');