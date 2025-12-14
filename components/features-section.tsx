import { User, Cloud, MessageSquare, Globe, Award, Rss } from "lucide-react"

const features = [
  {
    icon: User,
    title: "Create Characters",
    description: "Build avatars with personality sliders, traits, backstories, and visual customization",
    gradient: "from-lavender to-baby-blue",
    size: "large",
  },
  {
    icon: Cloud,
    title: "Daydream Stories",
    description: "Short, emotional, cinematic writing experiences",
    gradient: "from-rose to-peach",
    size: "small",
  },
  {
    icon: MessageSquare,
    title: "Screenplay Mode",
    description: "Dialogue-first layout for natural storytelling",
    gradient: "from-baby-blue to-lavender",
    size: "small",
  },
  {
    icon: Globe,
    title: "Story Universes",
    description: "Create interconnected worlds where your characters live and stories unfold",
    gradient: "from-peach to-rose",
    size: "large",
  },
  {
    icon: Award,
    title: "Monthly Awards",
    description: "Recognition for outstanding creativity",
    gradient: "from-lavender to-rose",
    size: "small",
  },
  {
    icon: Rss,
    title: "Community Feed",
    description: "Discover and engage with stories from fellow dreamers",
    gradient: "from-baby-blue to-peach",
    size: "small",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-primary mb-4 block">Features</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 text-balance">
            Everything you need to tell your story
          </h2>
        </div>

        {/* Pinterest-style masonry grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`break-inside-avoid glass rounded-3xl p-8 hover:shadow-xl transition-all duration-300 group border border-border/50 ${
                feature.size === "large" ? "pb-12" : ""
              }`}
            >
              <div
                className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}
              >
                <feature.icon className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>

              {feature.size === "large" && (
                <div className="mt-6 flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-lavender/50" />
                  <div className="w-8 h-8 rounded-full bg-rose/50 -ml-2" />
                  <div className="w-8 h-8 rounded-full bg-baby-blue/50 -ml-2" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
