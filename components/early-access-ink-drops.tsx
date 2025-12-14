export function EarlyAccessInkDrops() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Large flowing ink brush stroke - top left */}
      <svg className="absolute -top-20 -left-20 w-80 h-80 text-violet-200/30 animate-float-slow" viewBox="0 0 200 200">
        <path
          d="M40 100C40 60 60 40 100 40C140 40 160 60 160 100C160 140 140 160 100 160C60 160 40 140 40 100Z"
          fill="currentColor"
        />
        <path
          d="M80 80C80 60 100 50 120 60C140 70 150 90 140 110C130 130 110 140 90 130C70 120 80 100 80 80Z"
          fill="currentColor"
          opacity="0.5"
        />
      </svg>

      {/* Gold ink drop - top right */}
      <svg className="absolute top-32 right-[10%] w-10 h-16 text-amber-300/40 animate-float" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      {/* Lavender ink drop - left side */}
      <svg className="absolute top-1/2 left-[5%] w-8 h-14 text-violet-300/30 animate-float-delay" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      {/* Brush stroke - bottom right */}
      <svg
        className="absolute bottom-20 right-[15%] w-48 h-24 text-amber-200/20 animate-float-slow"
        viewBox="0 0 200 100"
      >
        <path
          d="M10 50C30 30 60 20 100 25C140 30 170 50 190 70"
          stroke="currentColor"
          strokeWidth="20"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {/* Quill - decorative */}
      <svg
        className="absolute bottom-1/3 left-[15%] w-20 h-20 text-amber-400/20 animate-float rotate-12"
        viewBox="0 0 64 64"
        fill="none"
      >
        <path
          d="M56 8C56 8 48 16 40 24C32 32 24 44 20 52L24 56C32 52 44 44 52 36C60 28 56 8 56 8Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="currentColor"
          fillOpacity="0.3"
        />
        <path d="M20 52L8 60L16 48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Small floating particles */}
      <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-amber-300/40 rounded-full animate-float" />
      <div className="absolute top-2/3 left-1/3 w-2 h-2 bg-violet-300/40 rounded-full animate-float-delay" />
      <div className="absolute bottom-1/4 right-1/3 w-2 h-2 bg-amber-200/50 rounded-full animate-float-slow" />
      <div className="absolute top-1/3 left-1/4 w-1.5 h-1.5 bg-violet-400/30 rounded-full animate-float" />
    </div>
  )
}
