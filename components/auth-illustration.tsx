export function AuthIllustration() {
  return (
    <div className="relative w-full aspect-square max-w-sm mx-auto">
      {/* Floating sparkles */}
      <div className="absolute top-8 right-12 w-2 h-2 bg-primary/60 rounded-full animate-float" />
      <div className="absolute top-20 left-8 w-3 h-3 bg-rose/50 rounded-full animate-float-delay" />
      <div className="absolute bottom-24 right-8 w-2 h-2 bg-baby-blue/60 rounded-full animate-float-slow" />
      <div className="absolute top-32 right-24 w-1.5 h-1.5 bg-lavender rounded-full animate-float" />

      {/* Main silhouette illustration */}
      <svg viewBox="0 0 300 300" fill="none" className="w-full h-full">
        {/* Background glow */}
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="inkHair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9b6dff" />
            <stop offset="50%" stopColor="#c4b5fd" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
          <linearGradient id="face" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2d2640" />
            <stop offset="100%" stopColor="#1a1625" />
          </linearGradient>
        </defs>

        <circle cx="150" cy="150" r="140" fill="url(#glow)" />

        {/* Flowing ink hair - right side */}
        <path
          d="M180 80 Q220 100 240 140 Q260 180 250 230 Q245 260 220 280"
          stroke="url(#inkHair)"
          strokeWidth="40"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
          className="animate-float-slow"
        />
        <path
          d="M175 90 Q200 120 210 160 Q220 200 200 250"
          stroke="url(#inkHair)"
          strokeWidth="25"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
          className="animate-float-delay"
        />
        <path
          d="M185 75 Q230 90 260 130 Q280 170 270 220"
          stroke="url(#inkHair)"
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
          className="animate-float"
        />

        {/* Flowing ink hair - left side */}
        <path
          d="M120 80 Q80 100 60 140 Q40 180 50 230"
          stroke="url(#inkHair)"
          strokeWidth="30"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
          className="animate-float"
        />
        <path
          d="M125 95 Q100 130 90 170 Q80 210 100 250"
          stroke="url(#inkHair)"
          strokeWidth="18"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
          className="animate-float-delay"
        />

        {/* Face silhouette */}
        <ellipse cx="150" cy="150" rx="55" ry="70" fill="url(#face)" />

        {/* Ink drops from hair */}
        <circle cx="250" cy="250" r="6" fill="#9b6dff" opacity="0.6" className="animate-float" />
        <circle cx="60" cy="240" r="4" fill="#bae6fd" opacity="0.5" className="animate-float-delay" />
        <circle cx="230" cy="200" r="3" fill="#f5a5c0" opacity="0.5" className="animate-float-slow" />
      </svg>

      {/* Additional floating elements */}
      <div className="absolute bottom-12 left-12">
        <svg className="w-8 h-8 text-primary/30 animate-float" viewBox="0 0 48 80">
          <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
        </svg>
      </div>
    </div>
  )
}
