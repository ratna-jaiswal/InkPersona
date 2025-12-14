import { Check, X } from "lucide-react"

export function ComparisonSection() {
  const comparisons = [
    { feature: "Screenplay-style writing", inkPersona: true, wattpad: false, ao3: false },
    { feature: "Character personality builder", inkPersona: true, wattpad: false, ao3: false },
    { feature: "Story universes", inkPersona: true, wattpad: false, ao3: false },
    { feature: "Daydream format", inkPersona: true, wattpad: false, ao3: false },
    { feature: "Monthly creative awards", inkPersona: true, wattpad: true, ao3: false },
    { feature: "Community features", inkPersona: true, wattpad: true, ao3: true },
  ]

  return (
    <section className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-rose/10 via-lavender/10 to-baby-blue/10" />

      <div className="relative max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-primary mb-4 block">Comparison</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 text-balance">
            Why InkPersona is different
          </h2>
        </div>

        <div className="glass-strong rounded-3xl overflow-hidden shadow-xl">
          <div className="grid grid-cols-4 gap-4 p-6 border-b border-border">
            <div className="text-sm font-medium text-muted-foreground">Feature</div>
            <div className="text-center">
              <span className="font-serif text-foreground">InkPersona</span>
            </div>
            <div className="text-center">
              <span className="text-muted-foreground">Wattpad</span>
            </div>
            <div className="text-center">
              <span className="text-muted-foreground">AO3</span>
            </div>
          </div>

          {comparisons.map((row, index) => (
            <div
              key={index}
              className={`grid grid-cols-4 gap-4 p-6 ${
                index !== comparisons.length - 1 ? "border-b border-border/50" : ""
              }`}
            >
              <div className="text-sm text-foreground">{row.feature}</div>
              <div className="flex justify-center">
                {row.inkPersona ? (
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                    <X className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="flex justify-center">
                {row.wattpad ? (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                    <Check className="w-4 h-4 text-muted-foreground" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                    <X className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="flex justify-center">
                {row.ao3 ? (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                    <Check className="w-4 h-4 text-muted-foreground" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                    <X className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
