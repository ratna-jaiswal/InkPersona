import { Sparkles } from "lucide-react"

export function EarlyCreatorBadge() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-md mx-auto">
        {/* Glassmorphism badge card */}
        <div className="relative group">
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-400/30 via-violet-400/30 to-amber-400/30 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="relative glass-strong rounded-2xl p-8 text-center">
            {/* Badge icon */}
            <div className="relative mx-auto w-24 h-24 mb-6">
              {/* Outer glow ring */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-300 to-amber-500 rounded-full blur-md opacity-40" />

              {/* Badge circle */}
              <div className="relative w-full h-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
                <Sparkles className="w-10 h-10 text-white" />
              </div>

              {/* Floating sparkles */}
              <div className="absolute -top-2 -right-1 w-3 h-3 bg-amber-300 rounded-full animate-float" />
              <div className="absolute -bottom-1 -left-2 w-2 h-2 bg-violet-300 rounded-full animate-float-delay" />
              <div className="absolute top-1/2 -right-3 w-2 h-2 bg-amber-200 rounded-full animate-float-slow" />
            </div>

            <h3 className="font-serif text-xl text-foreground mb-3">Early Creator Badge</h3>

            <p className="text-muted-foreground text-sm leading-relaxed">
              This badge will appear on your profile when InkPersona launches.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
