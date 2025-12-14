"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Heart, MessageCircle, Bookmark, ChevronDown, Sparkles } from "lucide-react"

const filters = ["Trending", "For You", "Following", "New"]
const genres = ["All Genres", "Fantasy", "Romance", "Sci-Fi", "Mystery", "Slice of Life"]
const moods = ["All Moods", "Dreamy", "Nostalgic", "Ethereal", "Romantic", "Adventurous"]

const feedContent = [
  {
    id: 1,
    type: "story",
    title: "The Wandering Star",
    author: "Luna Dreamer",
    mood: "Ethereal",
    cover: "/ethereal-fantasy-night-sky-with-stars-soft-pastel.jpg",
    likes: 234,
    comments: 42,
    saved: false,
  },
  {
    id: 2,
    type: "character",
    name: "Aria Nightshade",
    traits: ["Mysterious", "Kind", "Clever"],
    avatar: "/elegant-woman-silhouette-flowing-hair-soft-lavende.jpg",
    stories: 5,
  },
  {
    id: 3,
    type: "universe",
    name: "Crystal Kingdoms",
    description: "A world where emotions manifest as gemstones",
    cover: "/fantasy-crystal-palace-pastel-colors-dreamy.jpg",
    elements: 12,
  },
  {
    id: 4,
    type: "story",
    title: "Letters to Tomorrow",
    author: "Sage Writer",
    mood: "Nostalgic",
    cover: "/vintage-letters-roses-aesthetic-soft-pink.jpg",
    likes: 189,
    comments: 28,
    saved: true,
  },
  {
    id: 5,
    type: "character",
    name: "Finn Everhart",
    traits: ["Brave", "Loyal", "Dreamer"],
    avatar: "/young-man-silhouette-windswept-hair-blue-tones.jpg",
    stories: 3,
  },
  {
    id: 6,
    type: "story",
    title: "Moonlit Confessions",
    author: "Velvet Ink",
    mood: "Romantic",
    cover: "/moonlit-garden-glowing-flowers-romantic-soft.jpg",
    likes: 456,
    comments: 87,
    saved: false,
  },
  {
    id: 7,
    type: "universe",
    name: "The Dreaming Library",
    description: "Every book is a portal to another reality",
    cover: "/magical-library-floating-books-soft-light-pastel.jpg",
    elements: 24,
  },
  {
    id: 8,
    type: "character",
    name: "Nova Starling",
    traits: ["Curious", "Artistic", "Free-spirited"],
    avatar: "/cosmic-galaxy-hair-silhouette-purple-aesthetic.jpg",
    stories: 8,
  },
  {
    id: 9,
    type: "story",
    title: "Whispers in the Rain",
    author: "Cloud Weaver",
    mood: "Melancholic",
    cover: "/rainy-window-soft-blue-aesthetic-melancholic.jpg",
    likes: 312,
    comments: 56,
    saved: false,
  },
  {
    id: 10,
    type: "universe",
    name: "Velvet Twilight",
    description: "Where day and night coexist in eternal dusk",
    cover: "/twilight-sky-purple-orange-gradient-dreamy-clouds.jpg",
    elements: 18,
  },
  {
    id: 11,
    type: "story",
    title: "The Silk Garden",
    author: "Petal Dreams",
    mood: "Serene",
    cover: "/serene-garden-silk-flowers-soft-pink-aesthetic.jpg",
    likes: 278,
    comments: 34,
    saved: true,
  },
  {
    id: 12,
    type: "character",
    name: "Elara Moon",
    traits: ["Gentle", "Wise", "Enigmatic"],
    avatar: "/mystical-woman-moon-soft-silver-lavender.jpg",
    stories: 12,
  },
]

export function DashboardFeed() {
  const [activeFilter, setActiveFilter] = useState("For You")
  const [selectedGenre, setSelectedGenre] = useState("All Genres")
  const [selectedMood, setSelectedMood] = useState("All Moods")
  const [showGenreDropdown, setShowGenreDropdown] = useState(false)
  const [showMoodDropdown, setShowMoodDropdown] = useState(false)
  const [items, setItems] = useState(feedContent)
  const [loading, setLoading] = useState(false)
  const loaderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          loadMore()
        }
      },
      { threshold: 0.1 },
    )

    if (loaderRef.current) {
      observer.observe(loaderRef.current)
    }

    return () => observer.disconnect()
  }, [loading, items])

  const loadMore = () => {
    setLoading(true)
    // Simulate loading delay
    setTimeout(() => {
      const newItems = feedContent.map((item, index) => ({
        ...item,
        id: item.id + items.length + index,
      }))
      setItems((prev) => [...prev, ...newItems])
      setLoading(false)
    }, 800)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        {/* Main filters */}
        <div className="flex items-center gap-1 p-1 rounded-full bg-white/50 backdrop-blur-sm">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-[#c4b5fd] to-[#f9a8d4] text-white shadow-md"
                  : "text-[#6b5b7a] hover:bg-white/50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Genre dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowGenreDropdown(!showGenreDropdown)
              setShowMoodDropdown(false)
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm text-sm text-[#6b5b7a] hover:bg-white/70 transition-colors"
          >
            {selectedGenre}
            <ChevronDown className={`w-4 h-4 transition-transform ${showGenreDropdown ? "rotate-180" : ""}`} />
          </button>
          {showGenreDropdown && (
            <div className="absolute top-full left-0 mt-2 py-2 w-40 rounded-xl bg-white/90 backdrop-blur-md shadow-lg border border-white/50 z-20">
              {genres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => {
                    setSelectedGenre(genre)
                    setShowGenreDropdown(false)
                  }}
                  className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                    selectedGenre === genre ? "text-[#8b5cf6] bg-[#c4b5fd]/20" : "text-[#6b5b7a] hover:bg-[#c4b5fd]/10"
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Mood dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowMoodDropdown(!showMoodDropdown)
              setShowGenreDropdown(false)
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm text-sm text-[#6b5b7a] hover:bg-white/70 transition-colors"
          >
            {selectedMood}
            <ChevronDown className={`w-4 h-4 transition-transform ${showMoodDropdown ? "rotate-180" : ""}`} />
          </button>
          {showMoodDropdown && (
            <div className="absolute top-full left-0 mt-2 py-2 w-40 rounded-xl bg-white/90 backdrop-blur-md shadow-lg border border-white/50 z-20">
              {moods.map((mood) => (
                <button
                  key={mood}
                  onClick={() => {
                    setSelectedMood(mood)
                    setShowMoodDropdown(false)
                  }}
                  className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                    selectedMood === mood ? "text-[#8b5cf6] bg-[#c4b5fd]/20" : "text-[#6b5b7a] hover:bg-[#c4b5fd]/10"
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5">
        {items.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="break-inside-avoid mb-5"
            style={{
              animationDelay: `${(index % 12) * 50}ms`,
            }}
          >
            {item.type === "story" && <StoryCard story={item} />}
            {item.type === "character" && <CharacterCard character={item} />}
            {item.type === "universe" && <UniverseCard universe={item} />}
          </div>
        ))}
      </div>

      <div ref={loaderRef} className="flex justify-center py-8">
        {loading && (
          <div className="flex items-center gap-3 text-[#6b5b7a]">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-[#c4b5fd] animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-2 h-2 rounded-full bg-[#f9a8d4] animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-2 h-2 rounded-full bg-[#93c5fd] animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
            <span className="text-sm">Discovering more stories...</span>
          </div>
        )}
      </div>
    </div>
  )
}

function StoryCard({ story }: { story: any }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(story.saved || false)
  const [likeCount, setLikeCount] = useState(story.likes)

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    setLiked(!liked)
    setLikeCount(liked ? likeCount - 1 : likeCount + 1)
  }

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation()
    setSaved(!saved)
  }

  return (
    <div className="group cursor-pointer rounded-2xl overflow-hidden bg-white/60 backdrop-blur-sm border border-white/50 shadow-sm hover:shadow-xl hover:shadow-[#c4b5fd]/20 hover:-translate-y-2 transition-all duration-500 ease-out">
      <div className="relative overflow-hidden">
        <img
          src={story.cover || "/placeholder.svg"}
          alt={story.title}
          className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/80 backdrop-blur-sm text-[#6b5b7a] shadow-sm">
            {story.mood}
          </span>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-4">
        <h3 className="font-serif text-lg font-semibold text-[#2d1b4e] mb-1 group-hover:text-[#8b5cf6] transition-colors duration-300">
          {story.title}
        </h3>
        <p className="text-sm text-[#6b5b7a]/80 mb-3">by {story.author}</p>
        <div className="flex items-center gap-4 text-[#6b5b7a]/70">
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 text-sm transition-all duration-300 ${
              liked ? "text-[#f472b6] scale-110" : "hover:text-[#f472b6]"
            }`}
          >
            <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
            {likeCount}
          </button>
          <button className="flex items-center gap-1.5 text-sm hover:text-[#8b5cf6] transition-colors">
            <MessageCircle className="w-4 h-4" />
            {story.comments}
          </button>
          <button
            onClick={handleSave}
            className={`ml-auto transition-all duration-300 ${
              saved ? "text-[#8b5cf6] scale-110" : "hover:text-[#8b5cf6]"
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>
    </div>
  )
}

function CharacterCard({ character }: { character: any }) {
  return (
    <div className="group cursor-pointer rounded-2xl overflow-hidden bg-white/60 backdrop-blur-sm border border-white/50 shadow-sm hover:shadow-xl hover:shadow-[#c4b5fd]/20 hover:-translate-y-2 transition-all duration-500 ease-out">
      <div className="relative bg-gradient-to-br from-[#c4b5fd]/30 via-[#f9a8d4]/20 to-[#93c5fd]/30 p-8">
        <div className="absolute top-3 left-3">
          <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-white/70 backdrop-blur-sm text-[#6b5b7a]">
            <Sparkles className="w-3 h-3" />
            Character
          </span>
        </div>
        <img
          src={character.avatar || "/placeholder.svg"}
          alt={character.name}
          className="w-28 h-28 mx-auto rounded-full object-cover border-4 border-white/70 shadow-lg group-hover:scale-110 group-hover:border-[#c4b5fd]/50 transition-all duration-500"
        />
      </div>
      <div className="p-4 text-center">
        <h3 className="font-serif text-lg font-semibold text-[#2d1b4e] mb-2 group-hover:text-[#8b5cf6] transition-colors duration-300">
          {character.name}
        </h3>
        <div className="flex flex-wrap justify-center gap-1.5 mb-3">
          {character.traits.map((trait: string) => (
            <span
              key={trait}
              className="px-2.5 py-1 rounded-full text-xs bg-[#c4b5fd]/20 text-[#6b5b7a] border border-[#c4b5fd]/30"
            >
              {trait}
            </span>
          ))}
        </div>
        <p className="text-xs text-[#6b5b7a]/60">{character.stories} stories</p>
      </div>
    </div>
  )
}

function UniverseCard({ universe }: { universe: any }) {
  const [saved, setSaved] = useState(false)

  return (
    <div className="group cursor-pointer rounded-2xl overflow-hidden bg-white/60 backdrop-blur-sm border border-white/50 shadow-sm hover:shadow-xl hover:shadow-[#93c5fd]/20 hover:-translate-y-2 transition-all duration-500 ease-out">
      <div className="relative overflow-hidden">
        <img
          src={universe.cover || "/placeholder.svg"}
          alt={universe.name}
          className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2d1b4e]/70 via-[#2d1b4e]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-[#93c5fd] animate-pulse shadow-lg shadow-[#93c5fd]/50" />
            <span className="text-xs text-white/80 uppercase tracking-wider font-medium">Universe</span>
          </div>
          <h3 className="font-serif text-lg font-semibold text-white drop-shadow-lg">{universe.name}</h3>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            setSaved(!saved)
          }}
          className={`absolute top-3 right-3 p-2 rounded-full bg-white/20 backdrop-blur-sm transition-all duration-300 ${
            saved ? "text-[#8b5cf6] bg-white/80" : "text-white hover:bg-white/40"
          }`}
        >
          <Bookmark className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
        </button>
      </div>
      <div className="p-4">
        <p className="text-sm text-[#6b5b7a] mb-2">{universe.description}</p>
        <p className="text-xs text-[#6b5b7a]/60">{universe.elements} elements</p>
      </div>
    </div>
  )
}
