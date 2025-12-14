import { Sparkles, BookOpen, Users } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: Sparkles,
      title: "Imagination",
      description: "Transform fleeting daydreams into vivid, immersive narratives",
    },
    {
      icon: BookOpen,
      title: "Stories",
      description: "Write in screenplay-style format designed for cinematic storytelling",
    },
    {
      icon: Users,
      title: "Characters",
      description: "Build deep, memorable characters with personality and backstory",
    },
  ]

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-lavender/10 to-transparent" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-primary mb-4 block">About InkPersona</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 text-balance">
            A sanctuary for dreamers and storytellers
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            InkPersona is where your imagination finds its voice. Create original characters, craft cinematic daydream
            stories, and connect with a community of creative souls who understand that the best stories begin as
            whispers in our minds.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-lavender to-rose/50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
