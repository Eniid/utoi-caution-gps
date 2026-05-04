type LogoProps = {
  width?: number;
  variant?: 'light' | 'dark';
};

export function UTOILogo({ width = 28, variant = 'light' }: LogoProps) {
  const src =
    variant === 'dark' ? '/logo-for-dark-bg.svg' : '/logo-for-light-bg.svg';

  return (
    <img
      src={src}
      alt="UTOI"
      width={width}
      style={{ height: 'auto', display: 'block' }}
    />
  );
}
