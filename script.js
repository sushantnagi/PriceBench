// Dropdown functionality
function toggleDropdown(contentId) {
    const content = document.getElementById(contentId);
    const toggle = content.previousElementSibling;
    const icon = toggle.querySelector('.dropdown-icon');
    
    // Toggle active class
    content.classList.toggle('active');
    toggle.classList.toggle('active');
    
    // Close other dropdowns
    const allDropdownContents = document.querySelectorAll('.dropdown-content');
    const allDropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    allDropdownContents.forEach(dropdown => {
        if (dropdown !== content) {
            dropdown.classList.remove('active');
        }
    });
    
    allDropdownToggles.forEach(toggle => {
        if (toggle !== content.previousElementSibling) {
            toggle.classList.remove('active');
        }
    });
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation to sections
    const sections = document.querySelectorAll('.content-section, .description-section');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Handle navigation clicks
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add active state to navigation based on scroll position
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        const headerHeight = document.querySelector('.header').offsetHeight;
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    });
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Handle responsive navigation
function toggleMobileNav() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('mobile-active');
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.dropdown-section')) {
        const allDropdownContents = document.querySelectorAll('.dropdown-content');
        const allDropdownToggles = document.querySelectorAll('.dropdown-toggle');
        
        allDropdownContents.forEach(content => {
            content.classList.remove('active');
        });
        
        allDropdownToggles.forEach(toggle => {
            toggle.classList.remove('active');
        });
    }
});

// Add hover effects and animations
document.addEventListener('DOMContentLoaded', function() {
    // Add typing effect for placeholder text (optional)
    const placeholderText = document.querySelector('.placeholder-text');
    if (placeholderText) {
        const text = placeholderText.textContent;
        placeholderText.textContent = '';
        
        let i = 0;
        const typeWriter = function() {
            if (i < text.length) {
                placeholderText.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 1000);
    }
});