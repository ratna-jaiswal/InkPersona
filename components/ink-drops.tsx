export function InkDrops() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Ink drop 1 */}
      <svg className="absolute top-32 left-[10%] w-12 h-20 text-primary/20 animate-float" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      {/* Ink drop 2 */}
      <svg className="absolute top-48 right-[15%] w-8 h-14 text-rose/30 animate-float-delay" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      {/* Ink drop 3 */}
      <svg className="absolute bottom-40 left-[20%] w-10 h-16 text-baby-blue/30 animate-float-slow" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      {/* Quill */}
      <svg
        className="absolute top-64 right-[25%] w-16 h-16 text-primary/15 animate-float rotate-45"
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

      {/* Small dots */}
      <div className="absolute top-40 left-[30%] w-2 h-2 bg-lavender rounded-full animate-float-delay" />
      <div className="absolute top-60 right-[30%] w-3 h-3 bg-rose/50 rounded-full animate-float" />
      <div className="absolute bottom-60 left-[40%] w-2 h-2 bg-baby-blue/50 rounded-full animate-float-slow" />
    </div>
  )
}
