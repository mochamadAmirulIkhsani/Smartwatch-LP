interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

export default function Logo({ width = 48, height = 48, className = "" }: LogoProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background circle */}
      <circle cx="100" cy="100" r="95" fill="#F5F5F5" />
      
      {/* Shield background - gradient */}
      <defs>
        <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      
      {/* Shield shape */}
      <path
        d="M100 30 C120 30 140 35 155 42 C155 42 155 80 155 100 C155 130 130 150 100 165 C70 150 45 130 45 100 C45 80 45 42 45 42 C60 35 80 30 100 30 Z"
        fill="url(#shieldGradient)"
        stroke="#1E293B"
        strokeWidth="4"
      />
      
      {/* Vertical line divider */}
      <line x1="100" y1="30" x2="100" y2="165" stroke="#1E293B" strokeWidth="3" opacity="0.3" />
      
      {/* S letter - stylized diagonal stripes */}
      <path
        d="M65 70 L85 50 L95 60 L75 80 Z"
        fill="#1E293B"
      />
      <path
        d="M105 120 L125 100 L135 110 L115 130 Z"
        fill="#1E293B"
      />
      <path
        d="M85 95 L105 75 L115 85 L95 105 Z"
        fill="#1E293B"
      />
    </svg>
  );
}
