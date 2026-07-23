import { useBlockProps } from '@wordpress/block-editor';

export default function Container( {
	children,
	className = '',
} ) {
	return (
		<div className={ `lumora-container ${ className }` }>
			{ children }
		</div>
	);
}