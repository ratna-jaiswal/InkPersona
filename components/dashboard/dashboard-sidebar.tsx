"use client"

import { ChevronRight, Clock, FileText, Sparkles } from "lucide-react"

const yourCharacters = [
  { name: "Elara Moon", avatar: "/elegant-woman-silhouette-profile.jpg" },
  { name: "Theo Blackwood", avatar: "/mysterious-man-silhouette-profile.jpg" },
  { name: "Ivy Starling", avatar: "/young-woman-silhouette-with-braids.jpg" },
]

const continueWriting = [
  { title: "Chapter 12: The Revelation", story: "The Wandering Star", progress: 68 },
  { title: "Scene 3: First Meeting", story: "Moonlit Hearts", progress: 45 },
]

const drafts = [
  { title: "Untitled Story", updated: "2 hours ago" },
  { title: "The Garden of Dreams", updated: "Yesterday" },
]

const recommended = [
  { title: "Whispers in the Wind", author: "Celestial Writer", mood: "Mystical" },
  { title: "Echoes of Yesterday", author: "Silver Quill", mood: "Melancholic" },
]

export function DashboardSidebar() {
  return (
    <div className="space-y-6">
      {/* Your Characters */}
      <div className="glass rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif text-lg font-semibold text-foreground">Your Characters</h3>
          <button className="text-primary text-sm hover:underline">View all</button>
        </div>
        <div className="space-y-3">
          {yourCharacters.map((char) => (
            <div
              key={char.name}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer group"
            >
              <img
                src={char.avatar || "/placeholder.svg"}
                alt={char.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-lavender/50"
              />
              <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                {char.name}
              </span>
              <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>

      {/* Continue Writing */}
      <div className="glass rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-primary" />
          <h3 className="font-serif text-lg font-semibold text-foreground">Continue Writing</h3>
        </div>
        <div className="space-y-3">
          {continueWriting.map((item) => (
            <div
              key={item.title}
              className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
            >
              <p className="text-sm font-medium text-foreground mb-1">{item.title}</p>
              <p className="text-xs text-muted-foreground mb-2">{item.story}</p>
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Drafts */}
      <div className="glass rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-muted-foreground" />
          <h3 className="font-serif text-lg font-semibold text-foreground">Drafts</h3>
        </div>
        <div className="space-y-2">
          {drafts.map((draft) => (
            <div
              key={draft.title}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
            >
              <span className="text-sm text-foreground">{draft.title}</span>
              <span className="text-xs text-muted-foreground">{draft.updated}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Stories */}
      <div className="glass rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-accent" />
          <h3 className="font-serif text-lg font-semibold text-foreground">Recommended</h3>
        </div>
        <div className="space-y-3">
          {recommended.map((story) => (
            <div
              key={story.title}
              className="p-3 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer"
            >
              <p className="text-sm font-medium text-foreground mb-1">{story.title}</p>
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">by {story.author}</p>
                <span className="text-xs px-2 py-0.5 rounded-full bg-accent/20 text-accent-foreground">
                  {story.mood}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
