<?php
/**
 * Plugin Name: Lumora Blocks
 * Plugin URI: https://github.com/yourusername/lumora
 * Description: Custom Gutenberg blocks for the Lumora ecosystem.
 * Version: 0.1.0
 * Author: Sonie
 * License: GPL-2.0-or-later
 * Text Domain: lumora-blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register all Lumora blocks.
 */
function lumora_register_blocks() {

	$blocks = glob(
		plugin_dir_path( __FILE__ ) . 'build/blocks/*',
		GLOB_ONLYDIR
	);

	foreach ( $blocks as $block ) {
		register_block_type( $block );
	}
}

add_action( 'init', 'lumora_register_blocks' );