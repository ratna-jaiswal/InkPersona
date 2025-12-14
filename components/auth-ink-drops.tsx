export function AuthInkDrops() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Soft gradient orbs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-lavender/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-rose/15 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-baby-blue/15 rounded-full blur-3xl" />

      {/* Ink drop 1 */}
      <svg className="absolute top-24 left-[8%] w-10 h-16 text-primary/15 animate-float" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      {/* Ink drop 2 */}
      <svg className="absolute bottom-32 right-[12%] w-8 h-14 text-rose/20 animate-float-delay" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      {/* Ink drop 3 */}
      <svg className="absolute top-1/2 left-[5%] w-6 h-10 text-baby-blue/20 animate-float-slow" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      {/* Small floating dots */}
      <div className="absolute top-40 right-[20%] w-2 h-2 bg-lavender/50 rounded-full animate-float" />
      <div className="absolute bottom-48 left-[25%] w-3 h-3 bg-rose/30 rounded-full animate-float-delay" />
      <div className="absolute top-60 left-[15%] w-2 h-2 bg-primary/30 rounded-full animate-float-slow" />

      {/* Quill feather */}
      <svg
        className="absolute bottom-40 right-[8%] w-12 h-12 text-primary/10 animate-float rotate-12"
        viewBox="0 0 64 64"
        fill="none"
      >
        <path
          d="M56 8C56 8 48 16 40 24C32 32 24 44 20 52L24 56C32 52 44 44 52 36C60 28 56 8 56 8Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M20 52L8 60L16 48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )
}
