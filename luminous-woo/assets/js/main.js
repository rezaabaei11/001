/**
 * Luminous Woo Theme - Main JavaScript
 * 
 * Handles dark/light mode toggle, mobile menu, and other interactive features
 * 
 * @package Luminous_Woo
 * @since 1.0.0
 */

(function() {
    'use strict';

    // DOM Elements
    const htmlElement = document.documentElement;
    const bodyElement = document.body;
    
    /**
     * Dark Mode Toggle
     */
    class DarkModeToggle {
        constructor() {
            this.storageKey = 'luminous_woo_theme';
            this.init();
        }

        init() {
            // Check for saved theme preference or default
            const savedTheme = localStorage.getItem(this.storageKey);
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            
            if (savedTheme) {
                this.setTheme(savedTheme);
            } else if (prefersDark) {
                this.setTheme('dark');
            }

            // Create toggle button if it doesn't exist
            this.createToggleButton();
            
            // Listen for system preference changes
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem(this.storageKey)) {
                    this.setTheme(e.matches ? 'dark' : 'light');
                }
            });
        }

        setTheme(theme) {
            if (theme === 'dark') {
                htmlElement.setAttribute('data-theme', 'dark');
                bodyElement.classList.add('dark-mode');
                bodyElement.classList.remove('light-mode');
            } else {
                htmlElement.removeAttribute('data-theme');
                bodyElement.classList.add('light-mode');
                bodyElement.classList.remove('dark-mode');
            }
            
            // Update toggle button state
            const toggleBtn = document.querySelector('.lw-theme-toggle');
            if (toggleBtn) {
                toggleBtn.setAttribute('aria-pressed', theme === 'dark');
                toggleBtn.querySelector('.lw-toggle-icon').textContent = 
                    theme === 'dark' ? '☀️' : '🌙';
            }
        }

        toggle() {
            const currentTheme = htmlElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            this.setTheme(newTheme);
            localStorage.setItem(this.storageKey, newTheme);
        }

        createToggleButton() {
            // Check if button already exists in header
            let toggleBtn = document.querySelector('.lw-theme-toggle');
            
            if (!toggleBtn) {
                toggleBtn = document.createElement('button');
                toggleBtn.className = 'lw-theme-toggle lw-btn lw-btn-secondary';
                toggleBtn.setAttribute('aria-label', 'تغییر تم');
                toggleBtn.setAttribute('aria-pressed', 'false');
                toggleBtn.innerHTML = `
                    <span class="lw-toggle-icon">🌙</span>
                    <span class="lw-toggle-text">${this.getToggleText()}</span>
                `;
                
                toggleBtn.addEventListener('click', () => this.toggle());
                
                // Try to insert in header
                const header = document.querySelector('header, .wp-block-site-title, .site-header');
                if (header) {
                    header.appendChild(toggleBtn);
                } else {
                    // Fallback: add to body
                    bodyElement.insertBefore(toggleBtn, bodyElement.firstChild);
                }
            }
        }

        getToggleText() {
            return htmlElement.getAttribute('data-theme') === 'dark' 
                ? 'حالت روشن' 
                : 'حالت تاریک';
        }
    }

    /**
     * Mobile Menu Toggle
     */
    class MobileMenu {
        constructor() {
            this.isOpen = false;
            this.init();
        }

        init() {
            this.createToggleButton();
            this.setupEventListeners();
        }

        createToggleButton() {
            const menuToggle = document.createElement('button');
            menuToggle.className = 'lw-mobile-menu-toggle';
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-controls', 'primary-menu');
            menuToggle.setAttribute('aria-label', 'منو');
            menuToggle.innerHTML = `
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
            `;
            
            // Add to header or navigation area
            const navContainer = document.querySelector('nav, .wp-block-navigation');
            if (navContainer) {
                navContainer.insertBefore(menuToggle, navContainer.firstChild);
            }
        }

        setupEventListeners() {
            document.addEventListener('click', (e) => {
                if (e.target.closest('.lw-mobile-menu-toggle')) {
                    this.toggle();
                }
                
                // Close menu when clicking outside
                if (this.isOpen && !e.target.closest('nav') && !e.target.closest('.lw-mobile-menu-toggle')) {
                    this.close();
                }
            });

            // Close on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.close();
                }
            });
        }

        toggle() {
            this.isOpen ? this.close() : this.open();
        }

        open() {
            this.isOpen = true;
            bodyElement.classList.add('lw-menu-open');
            const toggle = document.querySelector('.lw-mobile-menu-toggle');
            if (toggle) {
                toggle.setAttribute('aria-expanded', 'true');
            }
        }

        close() {
            this.isOpen = false;
            bodyElement.classList.remove('lw-menu-open');
            const toggle = document.querySelector('.lw-mobile-menu-toggle');
            if (toggle) {
                toggle.setAttribute('aria-expanded', 'false');
            }
        }
    }

    /**
     * Smooth Scroll for Anchor Links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    /**
     * Lazy Loading Images
     */
    function initLazyLoading() {
        if ('loading' in HTMLImageElement.prototype) {
            // Browser supports native lazy loading
            const images = document.querySelectorAll('img[loading="lazy"]');
            images.forEach(img => {
                img.src = img.dataset.src || img.src;
            });
        } else {
            // Fallback for browsers without native support
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
            script.async = true;
            document.body.appendChild(script);
        }
    }

    /**
     * Product Quick View (WooCommerce)
     */
    function initProductQuickView() {
        // Add quick view buttons to product grids
        const productGrids = document.querySelectorAll('.products, .woocommerce-loop-product__link');
        
        productGrids.forEach(grid => {
            if (!grid.querySelector('.lw-quick-view-btn')) {
                const quickViewBtn = document.createElement('button');
                quickViewBtn.className = 'lw-quick-view-btn lw-btn lw-btn-secondary';
                quickViewBtn.textContent = 'مشاهده سریع';
                quickViewBtn.setAttribute('aria-label', 'مشاهده سریع محصول');
                
                // Add click handler (would open modal in full implementation)
                quickViewBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    // TODO: Implement quick view modal
                    console.log('Quick view clicked');
                });
                
                grid.appendChild(quickViewBtn);
            }
        });
    }

    /**
     * Cart Drawer (WooCommerce)
     */
    class CartDrawer {
        constructor() {
            this.isOpen = false;
            this.init();
        }

        init() {
            this.createDrawer();
            this.setupEventListeners();
        }

        createDrawer() {
            const drawer = document.createElement('div');
            drawer.className = 'lw-cart-drawer';
            drawer.setAttribute('aria-hidden', 'true');
            drawer.innerHTML = `
                <div class="lw-cart-overlay"></div>
                <div class="lw-cart-content">
                    <div class="lw-cart-header">
                        <h2>سبد خرید</h2>
                        <button class="lw-cart-close" aria-label="بستن سبد خرید">&times;</button>
                    </div>
                    <div class="lw-cart-body">
                        <p class="lw-cart-empty">سبد خرید شما خالی است.</p>
                    </div>
                    <div class="lw-cart-footer">
                        <a href="/cart" class="lw-btn lw-btn-secondary">مشاهده سبد</a>
                        <a href="/checkout" class="lw-btn lw-btn-primary">تسویه حساب</a>
                    </div>
                </div>
            `;
            
            bodyElement.appendChild(drawer);
        }

        setupEventListeners() {
            // Open cart when clicking cart icon
            document.addEventListener('click', (e) => {
                if (e.target.closest('.cart-contents, .woocommerce-mini-cart__button')) {
                    e.preventDefault();
                    this.open();
                }
                
                // Close on overlay click
                if (e.target.classList.contains('lw-cart-overlay')) {
                    this.close();
                }
                
                // Close on close button
                if (e.target.classList.contains('lw-cart-close')) {
                    this.close();
                }
            });

            // Close on escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.close();
                }
            });
        }

        open() {
            this.isOpen = true;
            bodyElement.classList.add('lw-cart-open');
            document.querySelector('.lw-cart-drawer').setAttribute('aria-hidden', 'false');
        }

        close() {
            this.isOpen = false;
            bodyElement.classList.remove('lw-cart-open');
            document.querySelector('.lw-cart-drawer').setAttribute('aria-hidden', 'true');
        }
    }

    /**
     * Initialize all features
     */
    function init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        // Initialize components
        new DarkModeToggle();
        new MobileMenu();
        new CartDrawer();
        
        initSmoothScroll();
        initLazyLoading();
        
        // Initialize WooCommerce features if available
        if (typeof woocommerce_params !== 'undefined') {
            initProductQuickView();
        }

        // Dispatch custom event for other scripts
        window.dispatchEvent(new CustomEvent('luminousWooInitialized'));
        
        console.log('✨ Luminous Woo Theme initialized successfully');
    }

    // Start initialization
    init();

})();
