import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	RadioControl,
} from '@wordpress/components';

export default function AppearanceControl({
	value,
	onChange,
}) {
	return (
		<PanelBody
			title={__('Appearance', 'lumora-blocks')}
			initialOpen={true}
		>
			<RadioControl
				selected={value}
				options={[
					{
						label: __('Light', 'lumora-blocks'),
						value: 'light',
					},
					{
						label: __('Neutral', 'lumora-blocks'),
						value: 'neutral',
					},
					{
						label: __('Dark', 'lumora-blocks'),
						value: 'dark',
					},
					{
						label: __('Brand', 'lumora-blocks'),
						value: 'brand',
					},
				]}
				onChange={onChange}
			/>
		</PanelBody>
	);
}