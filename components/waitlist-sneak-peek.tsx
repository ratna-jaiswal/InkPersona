export function WaitlistSneakPeek() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">Sneak Peek</h2>

        <p className="text-muted-foreground mb-10">A glimpse into your creative universe</p>

        {/* Blurred preview */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 max-w-3xl mx-auto">
          {/* Mock app UI */}
          <div className="aspect-video bg-gradient-to-br from-card via-background to-muted p-6 blur-sm">
            {/* Header bar */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-primary/30" />
              <div className="h-4 w-32 bg-muted-foreground/20 rounded-full" />
              <div className="ml-auto flex gap-2">
                <div className="w-20 h-8 bg-primary/20 rounded-lg" />
                <div className="w-8 h-8 bg-muted-foreground/10 rounded-lg" />
              </div>
            </div>

            {/* Content grid */}
            <div className="grid grid-cols-4 gap-4">
              <div className="col-span-1 space-y-3">
                <div className="h-24 bg-lavender/30 rounded-xl" />
                <div className="h-16 bg-rose/20 rounded-xl" />
                <div className="h-20 bg-baby-blue/30 rounded-xl" />
              </div>
              <div className="col-span-3 space-y-4">
                <div className="h-32 bg-primary/10 rounded-xl" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-muted-foreground/10 rounded-xl" />
                  <div className="h-24 bg-lavender/20 rounded-xl" />
                </div>
              </div>
            </div>
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent flex items-end justify-center pb-8">
            <p className="font-serif text-lg text-foreground/80 italic">Your world is taking shape.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
