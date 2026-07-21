import {
    useBlockProps,
    InnerBlocks,
} from '@wordpress/block-editor';

export default function save( { attributes } ) {

    const { appearance } = attributes;

    const blockProps = useBlockProps.save({
        className: `lumora-section lumora-section--${appearance}`,
    });

    return (
        <section {...blockProps}>
            <div className="lumora-section__inner">
                <InnerBlocks.Content />
            </div>
        </section>
    );
}