export function CharacterSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-lavender/20 via-transparent to-rose/20" />

      {/* Floating ink illustrations */}
      <svg className="absolute left-10 top-1/4 w-32 h-48 text-primary/10" viewBox="0 0 128 192">
        <path
          d="M64 0C64 0 0 64 0 112C0 150 28 192 64 192C100 192 128 150 128 112C128 64 64 0 64 0Z"
          fill="currentColor"
        />
      </svg>
      <svg className="absolute right-10 bottom-1/4 w-24 h-36 text-rose/10 rotate-12" viewBox="0 0 128 192">
        <path
          d="M64 0C64 0 0 64 0 112C0 150 28 192 64 192C100 192 128 150 128 112C128 64 64 0 64 0Z"
          fill="currentColor"
        />
      </svg>

      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm uppercase tracking-widest text-primary mb-4 block">Character Creation</span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 text-balance">
              Bring your characters to life
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Design original characters with depth and personality. From appearance to backstory, every detail shapes
              who they become in your stories.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-lavender/50 rounded-xl flex items-center justify-center">
                  <span className="text-foreground font-serif">🎭</span>
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Personality Sliders</h4>
                  <p className="text-sm text-muted-foreground">
                    Fine-tune traits like introversion, creativity, and ambition
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-rose/50 rounded-xl flex items-center justify-center">
                  <span className="text-foreground font-serif">✨</span>
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Visual Avatars</h4>
                  <p className="text-sm text-muted-foreground">
                    Create unique visual representations of your characters
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-baby-blue/50 rounded-xl flex items-center justify-center">
                  <span className="text-foreground font-serif">📖</span>
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Rich Backstories</h4>
                  <p className="text-sm text-muted-foreground">Document history, relationships, and motivations</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="glass-strong rounded-3xl p-8 shadow-2xl">
              {/* Character card preview */}
              <div className="aspect-square bg-gradient-to-br from-lavender/60 to-rose/40 rounded-2xl flex items-center justify-center mb-6">
                <div className="w-32 h-48 bg-foreground/10 rounded-full" />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Creativity</span>
                  <div className="w-48 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="w-4/5 h-full bg-gradient-to-r from-lavender to-primary rounded-full" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Empathy</span>
                  <div className="w-48 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="w-11/12 h-full bg-gradient-to-r from-rose to-peach rounded-full" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Mystery</span>
                  <div className="w-48 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="w-3/5 h-full bg-gradient-to-r from-baby-blue to-lavender rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -top-4 -right-4 glass rounded-xl p-3 shadow-lg animate-float">
              <span className="text-sm font-medium text-foreground">+12 traits</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
