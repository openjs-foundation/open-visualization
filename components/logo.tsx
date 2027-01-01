import type { FC } from 'react';

/** Width and height of each logo file, in its own units. */
const SIZES = {
  openvis: [4906.28, 1022.5],
  'full-name': [9420.28, 1022.5],
  pair: [19391.64, 2038.73],
} as const;

type LogoProps = {
  readonly name: keyof typeof SIZES;
  readonly className?: string;
  readonly alt?: string;
};

/** The Open Visualization logo, with one file for light pages and one for dark pages. */
const Logo: FC<LogoProps> = ({ name, className = '', alt = '' }) => (
  <>
    <img
      src={`/${name}-on-light.svg`}
      width={SIZES[name][0]}
      height={SIZES[name][1]}
      alt={alt}
      className={`${className} dark:hidden`}
    />
    <img
      src={`/${name}-on-dark.svg`}
      width={SIZES[name][0]}
      height={SIZES[name][1]}
      alt={alt}
      className={`${className} hidden dark:block`}
    />
  </>
);

export default Logo;
