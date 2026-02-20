document.addEventListener('DOMContentLoaded', () => {
    if (window.AOS && typeof window.AOS.init === 'function') {
        window.AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });
    }

    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const menuButton = document.getElementById('menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        const currentTheme = localStorage.getItem('theme');

        if (currentTheme === 'dark') {
            body.setAttribute('data-theme', 'dark');
            if (icon) {
                icon.className = 'fas fa-sun';
            }
        }

        themeToggle.addEventListener('click', () => {
            const isDark = body.getAttribute('data-theme') === 'dark';

            if (isDark) {
                body.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                if (icon) {
                    icon.className = 'fas fa-moon';
                }
            } else {
                body.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                if (icon) {
                    icon.className = 'fas fa-sun';
                }
            }
        });
    }

    const reveal = () => {
        const revealElements = document.querySelectorAll('.reveal');

        revealElements.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const expanded = mobileMenu.classList.contains('active');
            menuButton.setAttribute('aria-expanded', String(expanded));
        });

        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                menuButton.setAttribute('aria-expanded', 'false');
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                mobileMenu.classList.remove('active');
                menuButton.setAttribute('aria-expanded', 'false');
            }
        });
    }

    window.addEventListener('scroll', reveal);
    reveal();
});