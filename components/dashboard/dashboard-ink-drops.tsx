export function DashboardInkDrops() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Soft gradient blobs */}
      <div className="absolute top-20 left-[5%] w-72 h-72 bg-lavender/20 rounded-full blur-3xl" />
      <div className="absolute top-60 right-[10%] w-96 h-96 bg-baby-blue/15 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-[15%] w-80 h-80 bg-rose/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-[20%] w-64 h-64 bg-peach/15 rounded-full blur-3xl" />

      {/* Floating ink drops */}
      <svg className="absolute top-40 left-[8%] w-6 h-10 text-primary/15 animate-float" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      <svg className="absolute top-72 right-[12%] w-5 h-8 text-rose/20 animate-float-delay" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      <svg className="absolute bottom-60 left-[25%] w-4 h-7 text-baby-blue/20 animate-float-slow" viewBox="0 0 48 80">
        <path d="M24 0C24 0 0 32 0 52C0 67 10.7 80 24 80C37.3 80 48 67 48 52C48 32 24 0 24 0Z" fill="currentColor" />
      </svg>

      {/* Small sparkle dots */}
      <div className="absolute top-32 right-[30%] w-2 h-2 bg-primary/30 rounded-full animate-pulse" />
      <div
        className="absolute top-96 left-[35%] w-1.5 h-1.5 bg-accent/40 rounded-full animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute bottom-48 right-[25%] w-2 h-2 bg-lavender/50 rounded-full animate-pulse"
        style={{ animationDelay: "0.5s" }}
      />
    </div>
  )
}
