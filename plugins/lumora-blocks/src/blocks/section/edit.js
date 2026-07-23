import {
	useBlockProps,
	InnerBlocks,
	InspectorControls,
} from '@wordpress/block-editor';

import AppearanceControl from '../../components/AppearanceControl';
import Container from '../../components/Container';

import './editor.scss';

export default function Edit( {
	attributes,
	setAttributes,
} ) {
	const { appearance } = attributes;

	const blockProps = useBlockProps( {
		className: `lumora-section lumora-section--${ appearance }`,
	} );

	return (
		<>
			<InspectorControls>
				<AppearanceControl
					value={ appearance }
					onChange={ ( value ) =>
						setAttributes( {
							appearance: value,
						} )
					}
				/>
			</InspectorControls>

			<section { ...blockProps }>
				<Container>
					<InnerBlocks
						renderAppender={ InnerBlocks.ButtonBlockAppender }
					/>
				</Container>
			</section>
		</>
	);
}