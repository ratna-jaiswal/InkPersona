const stories = [
  {
    title: "Midnight Reverie",
    author: "Celestine",
    excerpt: "She walked through the garden of memories, each flower a moment she'd rather forget...",
    gradient: "from-lavender to-baby-blue",
  },
  {
    title: "The Last Letter",
    author: "Nova",
    excerpt: "INT. COFFEE SHOP - GOLDEN HOUR\n\nHe unfolds the paper for the hundredth time.",
    gradient: "from-rose to-peach",
  },
  {
    title: "Echoes",
    author: "Stellaris",
    excerpt: "The universe whispered secrets only the lonely could hear...",
    gradient: "from-baby-blue to-lavender",
  },
  {
    title: "Between Worlds",
    author: "Luna",
    excerpt: "She existed in the spaces between heartbeats, where time meant nothing.",
    gradient: "from-peach to-rose",
  },
]

export function StoryShowcase() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-primary mb-4 block">Gallery</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 text-balance">
            Stories from the community
          </h2>
        </div>

        {/* Pinterest-style masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
          {stories.map((story, index) => (
            <div key={index} className={`break-inside-avoid group cursor-pointer ${index % 2 === 0 ? "" : "mt-8"}`}>
              <div className="glass rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300">
                <div
                  className={`bg-gradient-to-br ${story.gradient} p-6 ${index % 2 === 0 ? "aspect-[3/4]" : "aspect-square"}`}
                >
                  {/* Character silhouette placeholder */}
                  <div className="w-full h-1/2 flex items-center justify-center mb-4">
                    <div className="w-16 h-24 bg-foreground/10 rounded-full" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-sm text-primary mb-3">by {story.author}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 whitespace-pre-line">
                    {story.excerpt}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
