const creators = [
  { name: "Luna", stories: 24, followers: "1.2k", gradient: "from-lavender to-rose" },
  { name: "Celestine", stories: 18, followers: "890", gradient: "from-rose to-peach" },
  { name: "Nova", stories: 31, followers: "2.1k", gradient: "from-baby-blue to-lavender" },
  { name: "Stellaris", stories: 12, followers: "650", gradient: "from-peach to-rose" },
]

export function CommunitySection() {
  return (
    <section id="community" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-primary mb-4 block">Community</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 text-balance">Join early creators</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Be among the first to shape the InkPersona community. Connect with fellow dreamers and storytellers who
            share your passion for imaginative writing.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {creators.map((creator, index) => (
            <div
              key={index}
              className="glass rounded-3xl p-6 text-center hover:shadow-xl transition-all duration-300 group"
            >
              <div
                className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${creator.gradient} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`}
              >
                <span className="font-serif text-2xl text-foreground">{creator.name[0]}</span>
              </div>
              <h3 className="font-serif text-lg text-foreground mb-2">{creator.name}</h3>
              <div className="flex justify-center gap-4 text-sm text-muted-foreground">
                <span>{creator.stories} stories</span>
                <span>{creator.followers} followers</span>
              </div>
            </div>
          ))}
        </div>

        {/* Engagement stats */}
        <div className="mt-16 grid sm:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="font-serif text-5xl text-primary mb-2">500+</div>
            <p className="text-muted-foreground">Early Creators</p>
          </div>
          <div className="text-center">
            <div className="font-serif text-5xl text-primary mb-2">2,000+</div>
            <p className="text-muted-foreground">Characters Created</p>
          </div>
          <div className="text-center">
            <div className="font-serif text-5xl text-primary mb-2">10,000+</div>
            <p className="text-muted-foreground">Stories Written</p>
          </div>
        </div>
      </div>
    </section>
  )
}
