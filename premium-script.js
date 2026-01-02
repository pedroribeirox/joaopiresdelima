// ==========================================
// PREMIUM PORTFOLIO JAVASCRIPT
// João Pires de Lima
// ==========================================

// ========== VIMEO VIDEO (BACKGROUND MODE) ==========
// O vídeo do Vimeo está configurado com background=1 no iframe
// que automaticamente reproduz, silencia e faz loop sem necessidade de JavaScript adicional

// ========== PAGE LOADER ==========
window.addEventListener('load', () => {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('loaded');
        }, 1000);
    }
});

// ========== CUSTOM CURSOR ==========
const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.custom-cursor-dot');

if (cursor && cursorDot) {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animate() {
        // Smooth follow effect
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        dotX += (mouseX - dotX) * 0.2;
        dotY += (mouseY - dotY) * 0.2;
        
        cursor.style.transform = `translate(${cursorX - 20}px, ${cursorY - 20}px)`;
        cursorDot.style.transform = `translate(${dotX - 3}px, ${dotY - 3}px)`;
        
        requestAnimationFrame(animate);
    }
    animate();
    
    // Cursor hover effects
    const hoverElements = document.querySelectorAll('a, button, .category-card, .featured-item, .gallery-item, .photo-item');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform += ' scale(1.5)';
            cursor.style.borderColor = 'rgba(255, 255, 255, 0.6)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = cursor.style.transform.replace(' scale(1.5)', '');
            cursor.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        });
    });
}

// ========== NAVIGATION ==========
const nav = document.querySelector('.main-nav');
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

// Scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile menu toggle
if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
    
    // Close menu when clicking on a link
    const navLinksItems = navLinks.querySelectorAll('a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========== STATS COUNTER ANIMATION ==========
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Intersection Observer for stats
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'));
                if (target) {
                    animateCounter(stat, target);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ========== GALLERY FILTER ==========
const filterButtons = document.querySelectorAll('.filter-btn');
const photoItems = document.querySelectorAll('.photo-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter items
            photoItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ========== VIDEO LIGHTBOX ==========
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxVideo = document.querySelector('.lightbox-video');
const lightboxTitle = document.querySelector('.lightbox-title');
const lightboxDesc = document.querySelector('.lightbox-description');

if (galleryItems.length > 0 && lightbox) {
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const title = item.querySelector('.gallery-title')?.textContent || 'Project';
            const meta = item.querySelector('.gallery-meta')?.textContent || '';
            
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            if (lightboxTitle) lightboxTitle.textContent = title;
            if (lightboxDesc) lightboxDesc.textContent = meta;
            if (lightboxVideo) lightboxVideo.play();
        });
    });
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
            if (lightboxVideo) lightboxVideo.pause();
        });
    }
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
            if (lightboxVideo) lightboxVideo.pause();
        }
    });
}

// ========== IMAGE LIGHTBOX ==========
const photoItemsList = document.querySelectorAll('.photo-item');
const imageLightbox = document.getElementById('imageLightbox');
const lightboxImage = document.querySelector('.lightbox-image');
let currentImageIndex = 0;
let allImages = [];

if (photoItemsList.length > 0 && imageLightbox) {
    // Collect all images
    photoItemsList.forEach((item, index) => {
        const img = item.querySelector('.photo-image img');
        const title = item.querySelector('.photo-info h3')?.textContent || '';
        const desc = item.querySelector('.photo-info p')?.textContent || '';
        
        if (img) {
            allImages.push({
                src: img.src,
                alt: img.alt,
                title: title,
                desc: desc
            });
            
            item.addEventListener('click', () => {
                openImageLightbox(index);
            });
        }
    });
    
    // Close lightbox
    const imgLightboxClose = imageLightbox.querySelector('.lightbox-close');
    if (imgLightboxClose) {
        imgLightboxClose.addEventListener('click', closeImageLightbox);
    }
    
    // Navigation
    const imgLightboxPrev = imageLightbox.querySelector('.lightbox-prev');
    const imgLightboxNext = imageLightbox.querySelector('.lightbox-next');
    
    if (imgLightboxPrev) {
        imgLightboxPrev.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
            updateLightboxImage();
        });
    }
    
    if (imgLightboxNext) {
        imgLightboxNext.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex + 1) % allImages.length;
            updateLightboxImage();
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (imageLightbox.classList.contains('active')) {
            if (e.key === 'Escape') closeImageLightbox();
            if (e.key === 'ArrowLeft' && imgLightboxPrev) imgLightboxPrev.click();
            if (e.key === 'ArrowRight' && imgLightboxNext) imgLightboxNext.click();
        }
    });
    
    // Click outside to close
    imageLightbox.addEventListener('click', (e) => {
        if (e.target === imageLightbox) {
            closeImageLightbox();
        }
    });
}

function openImageLightbox(index) {
    currentImageIndex = index;
    updateLightboxImage();
    imageLightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeImageLightbox() {
    imageLightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxImage() {
    const image = allImages[currentImageIndex];
    const lightboxImg = imageLightbox.querySelector('.lightbox-image');
    const lightboxTitle = imageLightbox.querySelector('.lightbox-title');
    const lightboxDesc = imageLightbox.querySelector('.lightbox-description');
    
    if (lightboxImg) {
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.src = image.src;
            lightboxImg.alt = image.alt;
            lightboxImg.style.opacity = '1';
        }, 150);
    }
    
    if (lightboxTitle) lightboxTitle.textContent = image.title;
    if (lightboxDesc) lightboxDesc.textContent = image.desc;
}

// ========== PARALLAX EFFECTS ==========
const parallaxElements = document.querySelectorAll('[data-parallax]');

if (parallaxElements.length > 0) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(el => {
            const speed = el.getAttribute('data-parallax') || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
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

// Observe elements
document.querySelectorAll('.category-card, .featured-item, .gallery-item, .photo-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========== FEATURED PROJECTS HOVER ==========
const featuredItems = document.querySelectorAll('.featured-item');

featuredItems.forEach(item => {
    const image = item.querySelector('.featured-image img');
    
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
        
        if (image) {
            image.style.transform = `scale(1.05) translate(${x}px, ${y}px)`;
        }
    });
    
    item.addEventListener('mouseleave', () => {
        if (image) {
            image.style.transform = 'scale(1) translate(0, 0)';
        }
    });
});

// ========== SCROLL PROGRESS ==========
function updateScrollProgress() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) {
        progressBar.style.width = scrolled + '%';
    }
}

window.addEventListener('scroll', updateScrollProgress);

// ========== PERFORMANCE OPTIMIZATIONS ==========

// Lazy loading images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== CONSOLE SIGNATURE ==========
console.log(
    '%c João Pires de Lima %c Portfolio ',
    'background: #0a0a0a; color: #fff; font-size: 20px; padding: 10px 20px;',
    'background: #d4af37; color: #0a0a0a; font-size: 20px; padding: 10px 20px;'
);
console.log('%c Visual Storytelling through Excellence ', 'font-size: 12px; color: #999;');

// ========== HERO VIDEO EXPAND LIGHTBOX ==========
document.addEventListener('DOMContentLoaded', function() {
    const expandBtn = document.getElementById('expandVideoBtn');
    const videoLightbox = document.getElementById('videoLightbox');
    const closeLightbox = document.getElementById('closeLightbox');
    const lightboxPlayer = document.getElementById('lightboxVimeoPlayer');
    
    if (expandBtn && videoLightbox) {
        // Open lightbox when clicking expand button
        expandBtn.addEventListener('click', function() {
            // Set the video source with full controls (no background mode)
            lightboxPlayer.src = 'https://player.vimeo.com/video/1149358527?autoplay=1&loop=0&byline=1&title=1&portrait=1&color=d4af37';
            
            // Show lightbox
            videoLightbox.classList.add('active');
            
            // Prevent body scroll
            document.body.style.overflow = 'hidden';
        });
        
        // Close lightbox when clicking close button
        if (closeLightbox) {
            closeLightbox.addEventListener('click', closeLightboxFn);
        }
        
        // Close lightbox when clicking outside the video
        videoLightbox.addEventListener('click', function(e) {
            if (e.target === videoLightbox) {
                closeLightboxFn();
            }
        });
        
        // Close lightbox with ESC key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && videoLightbox.classList.contains('active')) {
                closeLightboxFn();
            }
        });
        
        function closeLightboxFn() {
            videoLightbox.classList.remove('active');
            
            // Stop video by clearing the source
            setTimeout(() => {
                lightboxPlayer.src = '';
            }, 600); // Wait for fade out animation
            
            // Restore body scroll
            document.body.style.overflow = '';
        }
    }
});