export function AppPreviewSection() {
  return (
    <section id="preview" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-lavender/20 via-baby-blue/10 to-rose/20" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-primary mb-4 block">Sneak Peek</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 text-balance">
            A glimpse into the experience
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Preview Card 1 */}
          <div className="group perspective">
            <div className="glass-strong rounded-3xl p-4 shadow-2xl shadow-primary/10 transform transition-all duration-500 group-hover:rotate-y-6 group-hover:-translate-y-2">
              <div className="bg-gradient-to-br from-lavender/80 to-rose/60 rounded-2xl aspect-[3/4] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
                <div className="text-center z-10">
                  <div className="w-20 h-20 bg-background/90 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="font-serif text-2xl text-foreground">OC</span>
                  </div>
                  <p className="text-foreground font-medium">Character Builder</p>
                </div>
              </div>
            </div>
          </div>

          {/* Preview Card 2 - Center, elevated */}
          <div className="group perspective md:-mt-8">
            <div className="glass-strong rounded-3xl p-4 shadow-2xl shadow-primary/20 transform transition-all duration-500 group-hover:rotate-y-6 group-hover:-translate-y-2">
              <div className="bg-gradient-to-br from-baby-blue/80 to-lavender/60 rounded-2xl aspect-[3/4] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
                <div className="text-center z-10 px-6">
                  <div className="space-y-2 text-left font-mono text-sm">
                    <p className="text-foreground/90">
                      <span className="text-primary">LUNA:</span>
                    </p>
                    <p className="text-foreground/70 italic">(whispers)</p>
                    <p className="text-foreground/90">{"The stars remember everything..."}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Preview Card 3 */}
          <div className="group perspective">
            <div className="glass-strong rounded-3xl p-4 shadow-2xl shadow-primary/10 transform transition-all duration-500 group-hover:rotate-y-6 group-hover:-translate-y-2">
              <div className="bg-gradient-to-br from-rose/80 to-peach/60 rounded-2xl aspect-[3/4] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
                <div className="text-center z-10">
                  <div className="w-16 h-16 bg-background/90 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                    <Globe className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-foreground font-medium">Universe Builder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Globe({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  )
}
