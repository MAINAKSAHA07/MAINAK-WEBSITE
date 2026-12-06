interface LogoProps {
  className?: string;
}

/**
 * Monogram: an italic serif "MS" on a butter squircle, with a lavender dot like a signature's full stop.
 * Colors come from the theme, so it adapts to dark mode.
 */
const Logo = ({ className = 'h-10 w-10' }: LogoProps) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden>
    <rect x="1" y="1" width="46" height="46" rx="15" fill="rgb(var(--butter))" />
    <text
      x="21"
      y="32"
      textAnchor="middle"
      fontFamily="Fraunces, Georgia, serif"
      fontStyle="italic"
      fontWeight="500"
      fontSize="22"
      letterSpacing="-1.4"
      fill="rgb(var(--butter-ink))"
      style={{ fontVariationSettings: "'opsz' 48, 'SOFT' 100" }}
    >
      MS
    </text>
    <circle cx="40" cy="31.5" r="2.6" fill="rgb(var(--lavender-ink))" />
  </svg>
);

export default Logo;
