export function WaitlistInkDrops() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Character silhouette 1 */}
      <svg
        className="absolute top-32 left-[8%] w-20 h-28 text-primary/10 animate-float-slow"
        viewBox="0 0 80 112"
        fill="currentColor"
      >
        <ellipse cx="40" cy="20" rx="16" ry="18" />
        <path d="M20 45C20 45 15 112 40 112C65 112 60 45 60 45C60 45 55 35 40 35C25 35 20 45 20 45Z" />
      </svg>

      {/* Character silhouette 2 */}
      <svg
        className="absolute bottom-48 right-[10%] w-16 h-24 text-rose/15 animate-float-delay"
        viewBox="0 0 80 112"
        fill="currentColor"
      >
        <ellipse cx="40" cy="20" rx="16" ry="18" />
        <path d="M20 45C20 45 15 112 40 112C65 112 60 45 60 45C60 45 55 35 40 35C25 35 20 45 20 45Z" />
      </svg>

      {/* Ink drops */}
      <svg className="absolute top-48 right-[20%] w-10 h-16 text-lavender/40 animate-float" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      <svg className="absolute top-64 left-[15%] w-8 h-14 text-baby-blue/30 animate-float-delay" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      <svg className="absolute bottom-32 left-[25%] w-6 h-10 text-rose/25 animate-float-slow" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      {/* Quill pen */}
      <svg
        className="absolute top-80 right-[30%] w-14 h-14 text-primary/20 animate-float rotate-[30deg]"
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

      {/* Sparkle dots */}
      <div className="absolute top-36 left-[40%] w-2 h-2 bg-primary/40 rounded-full animate-pulse" />
      <div
        className="absolute top-56 right-[35%] w-1.5 h-1.5 bg-rose/50 rounded-full animate-pulse"
        style={{ animationDelay: "0.5s" }}
      />
      <div
        className="absolute bottom-52 left-[35%] w-2 h-2 bg-lavender/50 rounded-full animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-72 left-[50%] w-1 h-1 bg-baby-blue/60 rounded-full animate-pulse"
        style={{ animationDelay: "1.5s" }}
      />
    </div>
  )
}
