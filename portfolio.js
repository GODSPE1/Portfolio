// portfolio.js
document.addEventListener('DOMContentLoaded', () => {
        // 1. Dark Mode Logic
        const themeToggle = document.getElementById('theme-toggle');
        const body = document.body;
        const icon = themeToggle.querySelector('i');

        // Check for saved preference
        const currentTheme = localStorage.getItem('theme');
        if (currentTheme) {
            body.setAttribute('data-theme', currentTheme);
            if (currentTheme === 'dark') icon.className = 'fas fa-sun';
        }

        themeToggle.addEventListener('click', () => {
            let theme = 'light';
            if (body.getAttribute('data-theme') !== 'dark') {
                body.setAttribute('data-theme', 'dark');
                icon.className = 'fas fa-sun';
                theme = 'dark';
            } else {
                body.removeAttribute('data-theme');
                icon.className = 'fas fa-moon';
            }
            localStorage.setItem('theme', theme);
        });

        // 2. Scroll Reveal Logic
        const reveal = () => {
            const reveals = document.querySelectorAll('.reveal');
            for (let i = 0; i < reveals.length; i++) {
                const windowHeight = window.innerHeight;
                const elementTop = reveals[i].getBoundingClientRect().top;
                const elementVisible = 150;
                if (elementTop < windowHeight - elementVisible) {
                    reveals[i].classList.add('active');
                }
            }
        };

        window.addEventListener('scroll', reveal);
        // Run once on load to show elements already in view
        reveal();
    });