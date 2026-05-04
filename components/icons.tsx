import type { SVGProps } from 'react';

type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
} & Omit<SVGProps<SVGSVGElement>, 'width' | 'height' | 'stroke' | 'color'>;

const base = (size: number, color: string, strokeWidth: number, rest: SVGProps<SVGSVGElement>) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none' as const,
  stroke: color,
  strokeWidth,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...rest,
});

export const ShieldIcon = ({ size = 18, color = 'currentColor', ...rest }: IconProps) => (
  <svg {...base(size, color, 1.8, rest)}>
    <path d="M12 2L4 5v6c0 5.5 3.5 10 8 11 4.5-1 8-5.5 8-11V5l-8-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const LockIcon = ({ size = 14, color = 'currentColor', ...rest }: IconProps) => (
  <svg {...base(size, color, 2, rest)}>
    <rect x="4" y="11" width="16" height="11" rx="2" />
    <path d="M8 11V7a4 4 0 018 0v4" />
  </svg>
);

export const GiftIcon = ({ size = 18, color = 'currentColor', ...rest }: IconProps) => (
  <svg {...base(size, color, 1.8, rest)}>
    <rect x="3" y="8" width="18" height="4" />
    <path d="M5 12v9h14v-9M12 8v13M12 8s-3-5-6-3 0 3 6 3zM12 8s3-5 6-3 0 3-6 3z" />
  </svg>
);

export const GPSIcon = ({ size = 18, color = 'currentColor', ...rest }: IconProps) => (
  <svg {...base(size, color, 1.8, rest)}>
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" fill={color} />
  </svg>
);

export const HeartIcon = ({ size = 18, color = 'currentColor', ...rest }: IconProps) => (
  <svg {...base(size, color, 1.8, rest)}>
    <path d="M12 21s-7-4.5-9-9.5C1.5 7 4 4 7 4c2 0 3.5 1.5 5 3 1.5-1.5 3-3 5-3 3 0 5.5 3 4 7.5-2 5-9 9.5-9 9.5z" />
  </svg>
);

export const EyeIcon = ({ size = 18, color = 'currentColor', ...rest }: IconProps) => (
  <svg {...base(size, color, 1.8, rest)}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const ArrowRightIcon = ({ size = 18, color = 'currentColor', ...rest }: IconProps) => (
  <svg {...base(size, color, 2, rest)}>
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

export const ArrowLeftIcon = ({ size = 18, color = 'currentColor', ...rest }: IconProps) => (
  <svg {...base(size, color, 2, rest)}>
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

export const CheckIcon = ({ size = 18, color = 'currentColor', strokeWidth = 2.5, ...rest }: IconProps) => (
  <svg {...base(size, color, strokeWidth, rest)}>
    <path d="M5 12l5 5L20 7" />
  </svg>
);

export const PlusIcon = ({ size = 18, color = 'currentColor', ...rest }: IconProps) => (
  <svg {...base(size, color, 2, rest)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const PhoneIcon = ({ size = 18, color = 'currentColor', ...rest }: IconProps) => (
  <svg {...base(size, color, 1.8, rest)}>
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13 1.05.37 2.07.72 3a2 2 0 01-.45 2.11L8.09 10.91a16 16 0 006 6l2.08-2.08a2 2 0 012.11-.45c.93.35 1.95.59 3 .72A2 2 0 0122 16.92z" />
  </svg>
);

export const MenuIcon = ({ size = 18, color = 'currentColor', ...rest }: IconProps) => (
  <svg {...base(size, color, 1.8, rest)}>
    <path d="M3 12h18M3 6h18M3 18h18" />
  </svg>
);

export const VisaMark = () => (
  <svg width="36" height="12" viewBox="0 0 36 12" fill="none" aria-label="Visa">
    <text
      x="0"
      y="10"
      fontFamily="Archivo, sans-serif"
      fontWeight="900"
      fontSize="12"
      fill="#1a1f71"
      fontStyle="italic"
    >
      VISA
    </text>
  </svg>
);

export const CardChip = () => (
  <svg width="34" height="26" viewBox="0 0 34 26" fill="none" aria-hidden="true">
    <rect x="1" y="1" width="32" height="24" rx="4" fill="#d4c98c" stroke="#9a8a4a" strokeWidth="0.6" />
    <path d="M12 1v24M22 1v24M1 9h32M1 17h32" stroke="#9a8a4a" strokeWidth="0.6" />
  </svg>
);
