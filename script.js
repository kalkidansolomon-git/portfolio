// Theme Toggle - DARK MODE DEFAULT
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;
        const toggleIcon = themeToggle.querySelector('i');
        const toggleText = themeToggle.querySelector('span');

        // Ensure dark mode is default (remove light, add dark)
        body.classList.remove('light');
        body.classList.add('dark');
        toggleIcon.classList.remove('fa-moon');
        toggleIcon.classList.add('fa-sun');
        toggleText.textContent = 'Light';
        localStorage.setItem('theme', 'dark');

        themeToggle.addEventListener('click', () => {
            if (body.classList.contains('dark')) {
                body.classList.remove('dark');
                body.classList.add('light');
                toggleIcon.classList.remove('fa-sun');
                toggleIcon.classList.add('fa-moon');
                toggleText.textContent = 'Dark';
                localStorage.setItem('theme', 'light');
            } else {
                body.classList.remove('light');
                body.classList.add('dark');
                toggleIcon.classList.remove('fa-moon');
                toggleIcon.classList.add('fa-sun');
                toggleText.textContent = 'Light';
                localStorage.setItem('theme', 'dark');
            }
        });

        // Hamburger Menu Toggle for Mobile
        const hamburgerBtn = document.getElementById('hamburgerBtn');
        const navLinks = document.getElementById('navLinks');

        hamburgerBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Change icon
            const icon = hamburgerBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close mobile menu when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = hamburgerBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });

        // Smooth Navigation
        document.querySelectorAll('.nav-links a, .hero-buttons a, .nav-logo').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });

        // Contact Form Submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;
                
                if (name && email && message) {
                    const toast = document.createElement('div');
                    toast.textContent = '✨ Thanks for reaching out! I\'ll get back to you soon.';
                    toast.style.position = 'fixed';
                    toast.style.bottom = '20px';
                    toast.style.left = '50%';
                    toast.style.transform = 'translateX(-50%)';
                    toast.style.backgroundColor = body.classList.contains('dark') ? '#333' : '#000';
                    toast.style.color = '#fff';
                    toast.style.padding = '12px 24px';
                    toast.style.borderRadius = '50px';
                    toast.style.zIndex = '9999';
                    toast.style.fontSize = '14px';
                    toast.style.fontWeight = '500';
                    toast.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                    document.body.appendChild(toast);
                    
                    setTimeout(() => {
                        toast.remove();
                    }, 3000);
                    
                    contactForm.reset();
                } else {
                    alert('Please fill in all fields.');
                }
            });
        }

        // Active navigation highlight on scroll
        const sections = document.querySelectorAll('section');
        const navLinkItems = document.querySelectorAll('.nav-links a');
        
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinkItems.forEach(link => {
                const href = link.getAttribute('href');
                if (href && href.substring(1) === current) {
                    link.style.color = 'var(--accent)';
                } else if (link.style.color) {
                    link.style.color = '';
                }
            });
        });