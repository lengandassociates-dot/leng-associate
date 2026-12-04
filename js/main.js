/**
 * Leng & Associates - Website UI Interactions
 * Handles mobile menu toggle and scroll effects.
 */

document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const mobileDrawer = document.querySelector('.mobile-menu-drawer');
    const header = document.querySelector('.site-header');

    // 1. Mobile Menu Toggle
    if (navToggle && mobileDrawer) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navToggle.classList.contains('open');

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Close menu when clicking a link
        const mobileLinks = mobileDrawer.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileDrawer.contains(e.target) && navToggle.classList.contains('open')) {
                closeMenu();
            }
        });

        function openMenu() {
            navToggle.classList.add('open');
            mobileDrawer.classList.add('open');
            document.body.style.overflow = 'hidden'; // Prevent scroll
        }

        function closeMenu() {
            navToggle.classList.remove('open');
            mobileDrawer.classList.remove('open');
            document.body.style.overflow = ''; // Restore scroll
        }
    }

    // 2. Header Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '5px 0';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
        } else {
            header.style.padding = '';
            header.style.boxShadow = '';
        }
    });

    console.log("Leng & Associates website UI initialized.");
});
