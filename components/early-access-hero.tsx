export function EarlyAccessHero() {
  return (
    <section className="relative pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Gold glow behind heading */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-32 bg-gradient-to-r from-amber-300/30 via-violet-300/20 to-amber-300/30 rounded-full blur-3xl" />

        <h1 className="relative font-serif text-5xl md:text-6xl lg:text-7xl text-foreground mb-6">
          Welcome, Early Creator <span className="inline-block animate-pulse">✨</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto">
          You&apos;re among the first to enter the InkPersona universe.
        </p>

        {/* Decorative gold line */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-amber-400/60" />
          <div className="w-2 h-2 rounded-full bg-amber-400/60" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-amber-400/60" />
        </div>
      </div>
    </section>
  )
}
