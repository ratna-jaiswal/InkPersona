import { Users, BookOpen, Globe } from "lucide-react"

const teasers = [
  {
    icon: Users,
    title: "Character Builder",
    description: "Craft personas with depth, personality, and soul.",
    gradient: "from-violet-400/80 to-purple-500/80",
    shadowColor: "shadow-violet-400/20",
  },
  {
    icon: BookOpen,
    title: "Story Editor",
    description: "Write screenplay-style narratives with cinematic flow.",
    gradient: "from-amber-400/80 to-orange-400/80",
    shadowColor: "shadow-amber-400/20",
  },
  {
    icon: Globe,
    title: "Universe Creation",
    description: "Build immersive worlds with rich lore and settings.",
    gradient: "from-sky-400/80 to-blue-500/80",
    shadowColor: "shadow-sky-400/20",
  },
]

export function EarlyAccessTeasers() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl text-center text-foreground mb-12">A Glimpse of What Awaits</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {teasers.map((teaser, index) => (
            <div key={teaser.title} className="group relative" style={{ animationDelay: `${index * 150}ms` }}>
              {/* 3D curved card effect */}
              <div
                className={`relative glass rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${teaser.shadowColor}`}
              >
                {/* Icon with gradient background */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${teaser.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <teaser.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="font-serif text-xl text-foreground mb-3">{teaser.title}</h3>

                <p className="text-muted-foreground text-sm leading-relaxed">{teaser.description}</p>

                {/* Decorative corner accent */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-amber-300/30 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
