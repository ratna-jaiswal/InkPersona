import { Sparkles, BookOpen, Film } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Character Creation",
    description: "Design and bring to life characters with unique personalities, backstories, and visual identities.",
    gradient: "from-primary/20 to-lavender/30",
  },
  {
    icon: BookOpen,
    title: "Daydream Stories",
    description: "Weave your imagination into immersive narratives that flow like waking dreams.",
    gradient: "from-baby-blue/20 to-primary/20",
  },
  {
    icon: Film,
    title: "Screenplay Mode",
    description: "Transform your stories into cinematic screenplays with professional formatting.",
    gradient: "from-rose/20 to-peach/30",
  },
]

export function WaitlistFeatures() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl text-center text-foreground mb-4">What's Coming for You</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">
          Your creative toolkit is being prepared
        </p>

        {/* Pinterest-style masonry grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`glass rounded-2xl p-6 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 group ${
                index === 1 ? "md:translate-y-8" : ""
              }`}
            >
              {/* Gradient accent */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-lavender/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="font-serif text-xl text-foreground mb-2">{feature.title}</h3>

                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
