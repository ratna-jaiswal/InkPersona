import { Button } from "@/components/ui/button"
import { InkDrops } from "@/components/ink-drops"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-lavender/40 via-baby-blue/30 to-rose/30" />

      {/* Floating ink elements */}
      <InkDrops />

      {/* Decorative blurred shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-lavender/50 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose/40 rounded-full blur-3xl animate-float-delay" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-baby-blue/30 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Logo mark */}
        <div className="inline-flex items-center justify-center mb-8">
          <svg className="w-16 h-16 text-primary" viewBox="0 0 64 64" fill="none">
            <path
              d="M32 4C32 4 24 16 24 28C24 40 32 52 32 52C32 52 40 40 40 28C40 16 32 4 32 4Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M32 52L28 60M32 52L36 60" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="32" cy="28" r="4" fill="currentColor" />
          </svg>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground mb-6 tracking-tight text-balance">
          Ink your imagination.
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty leading-relaxed">
          Where daydreams become stories. Create characters, build universes, and write in screenplay-style.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-base shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
          >
            <Link href="/waitlist">Join the Waitlist</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full px-8 py-6 text-base border-primary/30 hover:bg-primary/5 transition-all bg-transparent"
          >
            <Link href="/auth">Explore the Vision</Link>
          </Button>
        </div>

        {/* App preview hint */}
        <div className="mt-16 relative">
          <div className="glass rounded-3xl p-2 max-w-3xl mx-auto shadow-2xl shadow-primary/10">
            <div className="bg-gradient-to-br from-lavender/60 to-rose/60 rounded-2xl aspect-video flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-background/80 rounded-2xl mx-auto mb-4 flex items-center justify-center backdrop-blur-sm">
                  <svg
                    className="w-8 h-8 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <p className="text-foreground/80 font-medium">Preview Coming Soon</p>
              </div>
            </div>
          </div>

          {/* Floating cards */}
          <div className="absolute -left-4 top-1/4 glass rounded-xl p-3 shadow-lg animate-float-slow hidden lg:block">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-rose/50" />
              <span className="text-sm font-medium">New character</span>
            </div>
          </div>

          <div className="absolute -right-4 top-1/3 glass rounded-xl p-3 shadow-lg animate-float hidden lg:block">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-lavender/50" />
              <span className="text-sm font-medium">Story created</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
