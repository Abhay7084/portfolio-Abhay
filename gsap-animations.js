
document.addEventListener('DOMContentLoaded', function() {
    
    gsap.registerPlugin(ScrollTrigger);
    
    
    gsap.from('.hero-title .word', {
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out'
    });
    
    gsap.from('.hero-subtitle', {
        duration: 1,
        y: 30,
        opacity: 0,
        delay: 0.5,
        ease: 'power3.out'
    });
    
    gsap.from('.hero-buttons', {
        duration: 1,
        y: 30,
        opacity: 0,
        delay: 0.8,
        ease: 'power3.out'
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: {
                        y: target.offsetTop - 80,
                        autoKill: false
                    },
                    ease: 'power3.inOut'
                });
                
               
                const mobileMenu = document.querySelector('.mobile-menu');
                if (mobileMenu) {
                    mobileMenu.classList.remove('active');
                }
            }
        });
    });
    

    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            mobileMenu.classList.toggle('active');
        });
        
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.navbar') && !e.target.closest('.mobile-menu')) {
                mobileMenu.classList.remove('active');
            }
        });
    }
    
    
    let scrollProgressBar = document.querySelector('.scroll-progress');
    if (scrollProgressBar) {
        let ticking = false;
        
        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    const scrollTop = window.pageYOffset;
                    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                    const scrollPercent = scrollTop / docHeight;
                    scrollProgressBar.style.width = scrollPercent * 100 + '%';
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }
    
    
    gsap.utils.toArray('.project-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            duration: 0.6,
            delay: index * 0.05,
            ease: 'power2.out'
        });
    });
    

    gsap.utils.toArray('.skill-category').forEach((category) => {
        gsap.from(category.querySelectorAll('.skill-progress'), {
            scrollTrigger: {
                trigger: category,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            width: '0%',
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            onStart: function() {
                category.querySelectorAll('.skill-progress').forEach(bar => {
                    const originalWidth = bar.style.width;
                    bar.setAttribute('data-original-width', originalWidth);
                });
            }
        });
    });
    
   
    gsap.utils.toArray('.timeline-item').forEach((item) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
    

    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        x: -50,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
    });
    
    gsap.from('.about-image', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        x: 50,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
    });
    
  
    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
    });
    
    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        x: -30,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
    });
    
   
    gsap.to('.floating-card', {
        y: -10,
        duration: 2,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1
    });
    
    
    gsap.to('.scroll-indicator', {
        y: 10,
        duration: 1,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1
    });
    
 
    gsap.to('.wheel', {
        y: 12,
        duration: 1.5,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1
    });
    
    
    const hoverElements = {
        '.project-card': '.project-image',
        '.social-link': null,
        '.btn': null,
        '.timeline-marker': null,
        '.stat-card': null
    };
    
    Object.entries(hoverElements).forEach(([selector, childSelector]) => {
        document.querySelectorAll(selector).forEach(element => {
            element.addEventListener('mouseenter', function() {
                if (childSelector) {
                    gsap.to(this.querySelector(childSelector), {
                        scale: 1.05,
                        duration: 0.3,
                        ease: 'power3.out'
                    });
                } else {
                    gsap.to(this, {
                        scale: 1.1,
                        duration: 0.3,
                        ease: 'power3.out'
                    });
                }
            });
            
            element.addEventListener('mouseleave', function() {
                if (childSelector) {
                    gsap.to(this.querySelector(childSelector), {
                        scale: 1,
                        duration: 0.3,
                        ease: 'power3.out'
                    });
                } else {
                    gsap.to(this, {
                        scale: 1,
                        duration: 0.3,
                        ease: 'power3.out'
                    });
                }
            });
        });
    });
    
    
    const scrollToTopButton = document.querySelector('.scroll-to-top');
    if (scrollToTopButton) {
        let scrollTicking = false;
        
        window.addEventListener('scroll', function() {
            if (!scrollTicking) {
                window.requestAnimationFrame(function() {
                    if (window.pageYOffset > 300) {
                        gsap.to(scrollToTopButton, {
                            opacity: 1,
                            pointerEvents: 'auto',
                            duration: 0.2,
                            overwrite: 'auto'
                        });
                    } else {
                        gsap.to(scrollToTopButton, {
                            opacity: 0,
                            pointerEvents: 'none',
                            duration: 0.2,
                            overwrite: 'auto'
                        });
                    }
                    scrollTicking = false;
                });
                scrollTicking = true;
            }
        }, { passive: true });
        
        scrollToTopButton.addEventListener('click', function() {
            gsap.to(window, {
                duration: 1,
                scrollTo: {
                    y: 0,
                    autoKill: false
                },
                ease: 'power3.inOut'
            });
        });
    }
    
    console.log('GSAP animations optimized and initialized!');
});