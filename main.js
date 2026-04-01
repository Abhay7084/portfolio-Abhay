
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio website loaded successfully!');
    
   
    initializeNavigation();
    initializeResponsive();
    initializeFormHandling();
});


function initializeNavigation() {
    console.log('Initializing navigation...');
    
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
   
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
        
        
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
            });
        });
        
       
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.navbar') && mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
            }
        });
    }
    
   
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
}


function initializeResponsive() {
    console.log('Initializing responsive design...');
    
    
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            
            ScrollTrigger.refresh();
        }, 250);
    });
}


function initializeFormHandling() {
    console.log('Initializing form handling...');
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        
        const formInputs = contactForm.querySelectorAll('input, textarea');
        
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                gsap.to(this, {
                    borderColor: '#6366f1',
                    boxShadow: '0 0 0 3px rgba(99, 102, 241, 0.1)',
                    duration: 0.2,
                    ease: 'power2.out'
                });
            });
            
            input.addEventListener('blur', function() {
                gsap.to(this, {
                    borderColor: 'var(--border)',
                    boxShadow: 'none',
                    duration: 0.2,
                    ease: 'power2.out'
                });
            });
        });
    }
}

console.log('Main.js loaded successfully!');