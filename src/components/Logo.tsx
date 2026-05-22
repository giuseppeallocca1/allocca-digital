interface LogoProps {
  size?: number;
  fill?: string;
  cutout?: string;
  className?: string;
}

const Logo = ({ size = 36, fill = "hsl(var(--ink))", cutout = "hsl(var(--paper))", className = "" }: LogoProps) => (
  <svg
    viewBox="0 0 100 100"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path d="M 50 16 L 84 84 L 70 84 L 64 70 L 36 70 L 30 84 L 16 84 Z" fill={fill} />
    <path d="M 41 60 L 59 60 L 50 38 Z" fill={cutout} />
  </svg>
);

export default Logo;