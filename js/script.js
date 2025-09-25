// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Navigation functionality
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerOffset = 70;
                const elementPosition = targetSection.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation link highlighting
    function setActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Navbar background change on scroll
    function updateNavbar() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    }

    // Scroll event listeners
    window.addEventListener('scroll', function() {
        setActiveNavLink();
        updateNavbar();
        toggleScrollTopButton();
    });

    // Create and handle scroll to top button
    function createScrollTopButton() {
        const scrollTopBtn = document.createElement('button');
        scrollTopBtn.classList.add('scroll-top');
        scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
        document.body.appendChild(scrollTopBtn);

        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        return scrollTopBtn;
    }

    const scrollTopButton = createScrollTopButton();

    function toggleScrollTopButton() {
        if (window.scrollY > 300) {
            scrollTopButton.classList.add('show');
        } else {
            scrollTopButton.classList.remove('show');
        }
    }

    // Intersection Observer for animations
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

    // Animate elements on scroll
    const animatedElements = document.querySelectorAll('.skill-item, .project-card, .certificate-card, .timeline-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');

            // Basic form validation
            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }

            // Simulate form submission (replace with actual form handling)
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
        });
    }

    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.classList.add('notification', `notification-${type}`);
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add notification styles if not already added
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 90px;
                    right: 20px;
                    max-width: 400px;
                    padding: 1rem;
                    border-radius: 8px;
                    color: white;
                    z-index: 1001;
                    transform: translateX(100%);
                    transition: transform 0.3s ease;
                }
                .notification-success {
                    background: #00b894;
                }
                .notification-error {
                    background: #e74c3c;
                }
                .notification-info {
                    background: #6c5ce7;
                }
                .notification.show {
                    transform: translateX(0);
                }
                .notification-content {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                }
                .notification-close {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.2rem;
                    cursor: pointer;
                    padding: 0;
                    width: 20px;
                    height: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Handle close button
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            hideNotification(notification);
        });

        // Auto hide after 5 seconds
        setTimeout(() => {
            hideNotification(notification);
        }, 5000);
    }

    function hideNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    // Typing effect for hero section
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }



    // Parallax effect for hero section
    function handleParallax() {
        const hero = document.querySelector('.hero');
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    }

    window.addEventListener('scroll', handleParallax);

    // Counter animation for stats
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        }
        
        updateCounter();
    }

    // Animate counters when they come into view
    const stats = document.querySelectorAll('.stat h4');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent);
                animateCounter(entry.target, target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => {
        statsObserver.observe(stat);
    });

    // Skill bars animation (if you want to add progress bars)
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = progress + '%';
            }, 500);
        });
    }

    // Project filter functionality (if you want to add filters)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Remove active class from all buttons
            filterButtons.forEach(button => button.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            // Filter projects
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Dark mode toggle (optional feature)
    function createDarkModeToggle() {
        const darkModeBtn = document.createElement('button');
        darkModeBtn.classList.add('dark-mode-toggle');
        darkModeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        darkModeBtn.setAttribute('aria-label', 'Toggle dark mode');
        
        // Add dark mode styles
        const darkModeStyles = document.createElement('style');
        darkModeStyles.textContent = `
            .dark-mode-toggle {
                position: fixed;
                top: 50%;
                right: 20px;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                border: none;
                background: #333;
                color: white;
                cursor: pointer;
                z-index: 1000;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }
            .dark-mode-toggle:hover {
                background: #555;
                transform: scale(1.1);
            }
            body.dark-mode {
                background: #121212;
                color: #e0e0e0;
            }
            body.dark-mode .navbar {
                background: rgba(18, 18, 18, 0.95) !important;
            }
            body.dark-mode .nav-link {
                color: #e0e0e0;
            }
            body.dark-mode .section-title {
                color: #e0e0e0;
            }
        `;
        document.head.appendChild(darkModeStyles);
        
        document.body.appendChild(darkModeBtn);
        
        darkModeBtn.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const icon = this.querySelector('i');
            
            if (document.body.classList.contains('dark-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
                localStorage.setItem('darkMode', 'enabled');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
                localStorage.setItem('darkMode', 'disabled');
            }
        });
        
        // Check for saved dark mode preference
        if (localStorage.getItem('darkMode') === 'enabled') {
            document.body.classList.add('dark-mode');
            darkModeBtn.querySelector('i').classList.replace('fa-moon', 'fa-sun');
        }
    }

    // Uncomment to enable dark mode toggle
    // createDarkModeToggle();

    // Initialize AOS (Animate On Scroll) if you want to use it
    function initializeAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100
            });
        }
    }

    // Project data from analyzed directories
    const projectData = [
        {
            title: "ExamBuddy",
            description: "AI-powered study platform with quiz generation, note management, and real-time collaboration features. Includes OCR, multilingual support, and gamification.",
            image: "images/exambuddy.svg",
            technologies: ["Next.js", "Node.js", "MongoDB", "AI/ML", "Socket.IO"],
            github: "#",
            demo: "#"
        },
        {
            title: "Queue Reserver",
            description: "Digital queue management platform with real-time updates, geolocation-based vendor discovery, and WebSocket communication for efficient customer flow management.",
            image: "images/queue-reserver.svg",
            technologies: ["Next.js", "Express.js", "MongoDB", "Socket.IO", "JWT"],
            github: "#",
            demo: "#"
        },
        {
            title: "ReWear",
            description: "Sustainable fashion marketplace built for Odoo Hackathon. Features clothing exchange, payment integration, and user transaction management.",
            image: "images/rewear.svg",
            technologies: ["Next.js", "MongoDB", "Razorpay", "Socket.IO", "Payment Gateway"],
            github: "#",
            demo: "#"
        },
        {
            title: "Drum Production Manager",
            description: "MERN stack production workflow management system with role-based access control, order tracking, and real-time stock management.",
            image: "images/drum-production.svg",
            technologies: ["Next.js", "Express.js", "MongoDB", "JWT", "Role-based Auth"],
            github: "#",
            demo: "#"
        }
    ];

    // Load project data
    function loadProjectData() {
        const projectsGrid = document.querySelector('.projects-grid');
        if (projectsGrid) {
            projectsGrid.innerHTML = '';
            projectData.forEach(project => {
                const projectCard = document.createElement('div');
                projectCard.className = 'project-card';
                projectCard.innerHTML = `
                    <div class="project-image">
                        <img src="${project.image}" alt="${project.title}">
                        <div class="project-overlay">
                            <div class="project-links">
                                <a href="${project.demo}" class="project-link"><i class="fas fa-external-link-alt"></i></a>
                                <a href="${project.github}" class="project-link"><i class="fab fa-github"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                        <div class="project-tags">
                            ${project.technologies.map(tech => `<span class="tag">${tech}</span>`).join('')}
                        </div>
                    </div>
                `;
                projectsGrid.appendChild(projectCard);
            });
        }
    }

    // Load project data on page load
    loadProjectData();

    // Initialize everything
    initializeAOS();
    
    // Performance optimization: Debounce scroll events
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

    // Apply debounce to scroll-heavy functions
    const debouncedParallax = debounce(handleParallax, 16);
    window.removeEventListener('scroll', handleParallax);
    window.addEventListener('scroll', debouncedParallax);

    // Static data from files
    const internshipData = [
        {
            title: "Web Designing Intern",
            company: "Inkulture Corporation",
            date: "October 15, 2023 - December 31, 2023",
            description: "Completed Web Designing program at Inkulture Corporation. Demonstrated high level of dedication, creativity, and proficiency in web development.",
            achievements: [
                "Successfully completed comprehensive web designing program",
                "Mastered web development concepts and applications",
                "Demonstrated commitment to acquiring and applying development skills",
                "Recognized for accomplishments in web development training"
            ]
        }
    ];

    const courseData = [
        {
            type: "pdf",
            title: "MongoDB Database Certificate",
            issuer: "MongoDB",
            pdfPath: "assets/certificates/mongodb_Certificate_1.pdf",
            skills: ["MongoDB", "Database", "NoSQL"]
        },
        {
            type: "pdf",
            title: "MongoDB Advanced Course",
            issuer: "MongoDB",
            pdfPath: "assets/certificates/mongodb_course_2.pdf",
            skills: ["MongoDB", "Advanced", "Database Design"]
        },
        {
            type: "pdf",
            title: "Prompt Engineering Certificate",
            issuer: "Coursera",
            pdfPath: "assets/certificates/Coursera Prompt Enginearing Anuj Patel.pdf",
            skills: ["AI", "Prompt Engineering", "Machine Learning"]
        },
        {
            type: "pdf",
            title: "Web Design Certificate",
            issuer: "Teachnook",
            pdfPath: "assets/certificates/WEB design CERTIFICATE .pdf",
            skills: ["Web Design", "HTML", "CSS", "JavaScript"]
        }
    ];

    // Load internship data
    function loadInternshipData() {
        const timeline = document.querySelector('.timeline');
        if (timeline) {
            timeline.innerHTML = '';
            internshipData.forEach(internship => {
                const timelineItem = document.createElement('div');
                timelineItem.className = 'timeline-item';
                timelineItem.innerHTML = `
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <h3>${internship.title}</h3>
                        <h4>${internship.company}</h4>
                        <span class="timeline-date">${internship.date}</span>
                        <p>${internship.description}</p>
                        <ul>
                            ${internship.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                        </ul>
                    </div>
                `;
                timeline.appendChild(timelineItem);
            });
        }
    }

    // Load course data
    function loadCourseData() {
        const certificatesGrid = document.querySelector('.certificates-grid');
        if (certificatesGrid) {
            certificatesGrid.innerHTML = '';
            courseData.forEach(course => {
                const certificateCard = document.createElement('div');
                certificateCard.className = 'certificate-card';
                
                if (course.type === 'credly') {
                    certificateCard.className += ' credly-badge';
                    certificateCard.innerHTML = `
                        <div data-iframe-width="150" data-iframe-height="270" data-share-badge-id="${course.badgeId}" data-share-badge-host="https://www.credly.com"></div>
                        <div class="certificate-skills">
                            ${course.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                        </div>
                    `;
                } else if (course.type === 'coursera') {
                    certificateCard.className += ' coursera-cert';
                    certificateCard.innerHTML = `
                        <div class="certificate-icon">
                            <i class="fas fa-graduation-cap"></i>
                        </div>
                        <h3>${course.title}</h3>
                        <p class="certificate-issuer">Coursera</p>
                        <p class="certificate-date">2024</p>
                        <div class="certificate-skills">
                            ${course.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                        </div>
                        <a href="${course.link}" target="_blank" class="certificate-link">
                            <i class="fas fa-external-link-alt"></i> View Certificate
                        </a>
                    `;
                } else if (course.type === 'pdf') {
                    certificateCard.innerHTML = `
                        <div class="certificate-icon">
                            <i class="fas fa-file-pdf"></i>
                        </div>
                        <h3>${course.title}</h3>
                        <p class="certificate-issuer">${course.issuer}</p>
                        <div class="certificate-skills">
                            ${course.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                        </div>
                        <a href="${course.pdfPath}" target="_blank" class="certificate-link">
                            <i class="fas fa-external-link-alt"></i> View Certificate
                        </a>
                    `;
                }
                certificatesGrid.appendChild(certificateCard);
            });
            
            // Reload Credly script for badges
            const existingScript = document.querySelector('script[src*="credly.com"]');
            if (existingScript) {
                existingScript.remove();
            }
            const credlyScript = document.createElement('script');
            credlyScript.src = '//cdn.credly.com/assets/utilities/embed.js';
            credlyScript.async = true;
            document.body.appendChild(credlyScript);
        }
    }

    // Load data on page load
    loadInternshipData();
    loadCourseData();

    console.log('Portfolio website loaded successfully! 🚀');
});