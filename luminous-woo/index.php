<?php
/**
 * Luminous Woo - Main Template File
 * 
 * This file is required for WordPress to recognize the theme.
 * In a block theme, most templates are in the /templates directory.
 * 
 * @package Luminous_Woo
 * @since 1.0.0
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Load the header template part
get_template_part('parts/header');
?>

<main id="primary" class="site-main">
    <?php
    // The main loop
    if (have_posts()) :
        while (have_posts()) :
            the_post();
            the_content();
        endwhile;
    else :
        echo '<p>' . esc_html__('هیچ محتوایی یافت نشد.', 'luminous-woo') . '</p>';
    endif;
    ?>
</main>

<?php
// Load the footer template part
get_template_part('parts/footer');
