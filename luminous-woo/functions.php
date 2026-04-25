<?php
/**
 * Luminous Woo Theme Functions
 *
 * @package Luminous_Woo
 * @since 1.0.0
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Define theme constants
 */
define('LUMINOUS_WOO_VERSION', '1.0.0');
define('LUMINOUS_WOO_DIR', get_template_directory());
define('LUMINOUS_WOO_URI', get_template_directory_uri());

/**
 * Theme Setup
 */
function luminous_woo_setup() {
    // Add default posts and comments RSS feed links to head
    add_theme_support('automatic-feed-links');

    // Let WordPress manage the document title
    add_theme_support('title-tag');

    // Enable support for Post Thumbnails
    add_theme_support('post-thumbnails');
    
    // Set custom thumbnail sizes
    add_image_size('luminous-thumbnail', 400, 400, true);
    add_image_size('luminous-medium', 800, 600, true);
    add_image_size('luminous-large', 1200, 800, true);

    // Register navigation menus
    register_nav_menus(array(
        'primary' => esc_html__('Primary Menu', 'luminous-woo'),
        'footer'  => esc_html__('Footer Menu', 'luminous-woo'),
        'mobile'  => esc_html__('Mobile Menu', 'luminous-woo'),
    ));

    // Switch default core markup to output valid HTML5
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
        'navigation-widgets',
    ));

    // Add support for core custom logo
    add_theme_support('custom-logo', array(
        'height'      => 80,
        'width'       => 200,
        'flex-width'  => true,
        'flex-height' => true,
    ));

    // Add support for custom background
    add_theme_support('custom-background', array(
        'default-color' => 'ffffff',
    ));

    // Add support for custom header
    add_theme_support('custom-header', array(
        'default-image'      => '',
        'width'              => 1920,
        'height'             => 400,
        'flex-width'         => true,
        'flex-height'        => true,
    ));

    // Add support for responsive embeds
    add_theme_support('responsive-embeds');

    // Add support for editor styles
    add_theme_support('editor-styles');

    // Add support for align wide blocks
    add_theme_support('align-wide');

    // Add support for custom line height controls
    add_theme_support('custom-line-height');

    // Add support for experimental link color control
    add_theme_support('experimental-link-color');

    // Add WooCommerce support
    add_theme_support('woocommerce');
    add_theme_support('wc-product-gallery-zoom');
    add_theme_support('wc-product-gallery-lightbox');
    add_theme_support('wc-product-gallery-slider');

    // Load text domain
    load_theme_textdomain('luminous-woo', LUMINOUS_WOO_DIR . '/languages');
}
add_action('after_setup_theme', 'luminous_woo_setup');

/**
 * Enqueue scripts and styles
 */
function luminous_woo_scripts() {
    // Enqueue Google Fonts (Vazirmatn for Persian)
    wp_enqueue_style(
        'luminous-woo-fonts',
        'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100;200;300;400;500;600;700;800;900&display=swap',
        array(),
        null
    );

    // Enqueue main stylesheet
    wp_enqueue_style(
        'luminous-woo-style',
        get_stylesheet_uri(),
        array('luminous-woo-fonts'),
        LUMINOUS_WOO_VERSION
    );

    // Enqueue theme JavaScript
    wp_enqueue_script(
        'luminous-woo-main',
        LUMINOUS_WOO_URI . '/assets/js/main.js',
        array(),
        LUMINOUS_WOO_VERSION,
        true
    );

    // Localize script for AJAX and other variables
    wp_localize_script('luminous-woo-main', 'luminousWoo', array(
        'ajaxUrl' => admin_url('admin-ajax.php'),
        'nonce'   => wp_create_nonce('luminous_woo_nonce'),
        'isRTL'   => is_rtl(),
        'themeDir' => LUMINOUS_WOO_URI,
    ));

    // Comment reply script
    if (is_singular() && comments_open() && get_option('thread_comments')) {
        wp_enqueue_script('comment-reply');
    }
}
add_action('wp_enqueue_scripts', 'luminous_woo_scripts');

/**
 * Register widget areas
 */
function luminous_woo_widgets_init() {
    register_sidebar(array(
        'name'          => esc_html__('Sidebar', 'luminous-woo'),
        'id'            => 'sidebar-1',
        'description'   => esc_html__('Add widgets here to appear in your sidebar.', 'luminous-woo'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ));

    register_sidebar(array(
        'name'          => esc_html__('Footer Widget 1', 'luminous-woo'),
        'id'            => 'footer-1',
        'description'   => esc_html__('First footer widget area.', 'luminous-woo'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="widget-title">',
        'after_title'   => '</h4>',
    ));

    register_sidebar(array(
        'name'          => esc_html__('Footer Widget 2', 'luminous-woo'),
        'id'            => 'footer-2',
        'description'   => esc_html__('Second footer widget area.', 'luminous-woo'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="widget-title">',
        'after_title'   => '</h4>',
    ));

    register_sidebar(array(
        'name'          => esc_html__('Footer Widget 3', 'luminous-woo'),
        'id'            => 'footer-3',
        'description'   => esc_html__('Third footer widget area.', 'luminous-woo'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="widget-title">',
        'after_title'   => '</h4>',
    ));
}
add_action('widgets_init', 'luminous_woo_widgets_init');

/**
 * Custom excerpt length
 */
function luminous_woo_excerpt_length($length) {
    if (is_admin()) {
        return $length;
    }
    return 25;
}
add_filter('excerpt_length', 'luminous_woo_excerpt_length');

/**
 * Custom excerpt more
 */
function luminous_woo_excerpt_more($more) {
    if (is_admin()) {
        return $more;
    }
    return '&hellip;';
}
add_filter('excerpt_more', 'luminous_woo_excerpt_more');

/**
 * Add body classes for theme features
 */
function luminous_woo_body_classes($classes) {
    // Add class for RTL
    if (is_rtl()) {
        $classes[] = 'rtl';
    }

    // Add class for dark mode (will be toggled by JS)
    $classes[] = 'lw-theme-ready';

    // Add class for singular pages
    if (is_singular()) {
        $classes[] = 'singular';
    }

    return $classes;
}
add_filter('body_class', 'luminous_woo_body_classes');

/**
 * WooCommerce Customization
 */
if (class_exists('WooCommerce')) {
    /**
     * Change number of products per page
     */
    function luminous_woo_products_per_page() {
        return 12;
    }
    add_filter('loop_shop_per_page', 'luminous_woo_products_per_page');

    /**
     * Change number of related products
     */
    function luminous_woo_related_products_args($args) {
        $args['posts_per_page'] = 4;
        $args['columns'] = 4;
        return $args;
    }
    add_filter('woocommerce_output_related_products_args', 'luminous_woo_related_products_args');

    /**
     * Remove WooCommerce default styles
     */
    add_filter('woocommerce_enqueue_styles', '__return_false');

    /**
     * Add custom WooCommerce wrapper
     */
    remove_action('woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10);
    remove_action('woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10);

    add_action('woocommerce_before_main_content', 'luminous_woo_woocommerce_wrapper_start', 10);
    add_action('woocommerce_after_main_content', 'luminous_woo_woocommerce_wrapper_end', 10);

    function luminous_woo_woocommerce_wrapper_start() {
        echo '<main id="primary" class="site-main lw-container">';
    }

    function luminous_woo_woocommerce_wrapper_end() {
        echo '</main>';
    }
}

/**
 * Customizer additions
 */
function luminous_woo_customize_register($wp_customize) {
    // Add customizer sections, settings, and controls here
    
    // Example: Dark Mode Toggle Setting
    $wp_customize->add_setting('luminous_woo_dark_mode_default', array(
        'default'           => false,
        'sanitize_callback' => 'rest_sanitize_boolean',
        'transport'         => 'refresh',
    ));

    $wp_customize->add_control('luminous_woo_dark_mode_default', array(
        'label'       => esc_html__('Default to Dark Mode', 'luminous-woo'),
        'section'     => 'colors',
        'type'        => 'checkbox',
        'description' => esc_html__('Enable dark mode by default for all visitors.', 'luminous-woo'),
    ));
}
add_action('customize_register', 'luminous_woo_customize_register');

/**
 * Preload key resources for performance
 */
function luminous_woo_resource_hints($urls, $relation_type) {
    if ('preconnect' === $relation_type) {
        $urls[] = array(
            'href' => 'https://fonts.googleapis.com',
        );
        $urls[] = array(
            'href' => 'https://fonts.gstatic.com',
            'crossorigin' => 'anonymous',
        );
    }
    return $urls;
}
add_filter('wp_resource_hints', 'luminous_woo_resource_hints', 10, 2);

/**
 * Disable emoji scripts for better performance
 */
remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('wp_print_styles', 'print_emoji_styles');
remove_action('admin_print_scripts', 'print_emoji_detection_script');
remove_action('admin_print_styles', 'print_emoji_styles');

/**
 * Add SVG support
 */
function luminous_woo_mime_types($mimes) {
    $mimes['svg'] = 'image/svg+xml';
    return $mimes;
}
add_filter('upload_mimes', 'luminous_woo_mime_types');

/**
 * Theme deactivation cleanup
 */
function luminous_woo_deactivation() {
    // Clean up any theme-specific options if needed
}
register_deactivation_hook(__FILE__, 'luminous_woo_deactivation');
