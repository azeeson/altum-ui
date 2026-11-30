import {IconBase, type IconProps} from '../IconBase';

export const IconSidebar = (p: IconProps) => (
	<IconBase
		viewBox='0 0 16 16'
		fill='none'
		aria-hidden
		{...p}
	>
		<rect
			x='1.75'
			y='2.25'
			width='12.5'
			height='11.5'
			rx='1.5'
			stroke='currentColor'
			strokeWidth='1.5'
		/>
		<path
			d='M6 2.3v11.5'
			stroke='currentColor'
			strokeWidth='1.5'
		/>
	</IconBase>
);
