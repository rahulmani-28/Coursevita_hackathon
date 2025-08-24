"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Camera, Search, Filter, Star, MapPin, Calendar, Heart, Grid, List } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

const photographers = [
  {
    id: 1,
    name: "Sarah Johnson",
    specialization: "Wedding Photography",
    location: "New York, NY",
    rating: 4.9,
    reviews: 127,
    price: 299,
    image: "/photographer-portfolio.png?height=300&width=400&query=wedding photographer portfolio",
    tags: ["Wedding", "Portrait", "Event"],
    verified: true,
  },
  {
    id: 2,
    name: "Michael Chen",
    specialization: "Corporate Photography",
    location: "San Francisco, CA",
    rating: 4.8,
    reviews: 89,
    price: 199,
    image: "/photographer-portfolio.png?height=300&width=400&query=corporate photographer portfolio",
    tags: ["Corporate", "Headshots", "Event"],
    verified: true,
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    specialization: "Fashion & Portrait",
    location: "Los Angeles, CA",
    rating: 4.9,
    reviews: 156,
    price: 349,
    image: "/photographer-portfolio.png?height=300&width=400&query=fashion photographer portfolio",
    tags: ["Fashion", "Portrait", "Editorial"],
    verified: true,
  },
  {
    id: 4,
    name: "David Kim",
    specialization: "Event Photography",
    location: "Chicago, IL",
    rating: 4.7,
    reviews: 94,
    price: 249,
    image: "/photographer-portfolio.png?height=300&width=400&query=event photographer portfolio",
    tags: ["Event", "Corporate", "Social"],
    verified: true,
  },
  {
    id: 5,
    name: "Lisa Thompson",
    specialization: "Lifestyle Photography",
    location: "Austin, TX",
    rating: 4.8,
    reviews: 112,
    price: 179,
    image: "/photographer-portfolio.png?height=300&width=400&query=lifestyle photographer portfolio",
    tags: ["Lifestyle", "Family", "Portrait"],
    verified: true,
  },
  {
    id: 6,
    name: "James Wilson",
    specialization: "Commercial Photography",
    location: "Seattle, WA",
    rating: 4.9,
    reviews: 78,
    price: 399,
    image: "/photographer-portfolio.png?height=300&width=400&query=commercial photographer portfolio",
    tags: ["Commercial", "Product", "Architecture"],
    verified: true,
  },
]

export default function UserDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [favorites, setFavorites] = useState<number[]>([])

  const categories = ["All", "Wedding", "Portrait", "Event", "Corporate", "Fashion", "Lifestyle", "Commercial"]

  const filteredPhotographers = photographers.filter((photographer) => {
    const matchesSearch =
      photographer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      photographer.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      photographer.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || photographer.tags.includes(selectedCategory)
    return matchesSearch && matchesCategory
  })

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]))
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <motion.nav
        className="glass border-b border-white/10 sticky top-0 z-50"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Camera className="h-8 w-8 text-primary" />
              <span className="font-serif text-2xl font-bold">PhotoBook</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/dashboard" className="text-primary font-medium">
                Browse
              </Link>
              <Link href="/dashboard/bookings" className="text-muted-foreground hover:text-white transition-colors">
                My Bookings
              </Link>
              <Link href="/dashboard/favorites" className="text-muted-foreground hover:text-white transition-colors">
                Favorites
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-white">
                Profile
              </Button>
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-black bg-transparent"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="font-serif text-4xl font-bold mb-2">Find Your Perfect Photographer</h1>
          <p className="text-muted-foreground text-lg">Discover talented professionals for your next project</p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          className="glass-card p-6 rounded-xl mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search photographers, specializations, or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/5 border-white/20 focus:border-primary"
              />
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2">
              <motion.div whileTap={{ scale: 0.95 }}>
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={viewMode === "grid" ? "bg-primary text-black" : ""}
                >
                  <Grid className="h-4 w-4" />
                </Button>
              </motion.div>
              <motion.div whileTap={{ scale: 0.95 }}>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={viewMode === "list" ? "bg-primary text-black" : ""}
                >
                  <List className="h-4 w-4" />
                </Button>
              </motion.div>
            </div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" className="border-white/20 bg-white/5 hover:bg-white/10">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </motion.div>
          </div>

          {/* Category Filters */}
          <motion.div
            className="flex flex-wrap gap-2 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {categories.map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={selectedCategory === category ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category ? "bg-primary text-black" : "text-muted-foreground hover:text-white"
                  }
                >
                  {category}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        >
          <p className="text-muted-foreground">
            Showing {filteredPhotographers.length} photographer{filteredPhotographers.length !== 1 ? "s" : ""}
          </p>
        </motion.div>

        {/* Photographers Grid/List */}
        <motion.div
          className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotographers.map((photographer, index) => (
              <motion.div
                key={photographer.id}
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card
                  className={`glass-card p-0 overflow-hidden group cursor-pointer ${viewMode === "list" ? "flex" : ""}`}
                >
                  <div className={`relative ${viewMode === "list" ? "w-48 flex-shrink-0" : ""}`}>
                    <motion.img
                      src={photographer.image || "/placeholder.svg"}
                      alt={photographer.name}
                      className={`object-cover transition-transform duration-500 ${
                        viewMode === "list" ? "w-full h-full" : "w-full h-64"
                      }`}
                      whileHover={{ scale: 1.1 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Favorite Button */}
                    <motion.button
                      onClick={(e) => {
                        e.preventDefault()
                        toggleFavorite(photographer.id)
                      }}
                      className="absolute top-3 right-3 p-2 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <motion.div
                        animate={favorites.includes(photographer.id) ? { scale: [1, 1.3, 1] } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            favorites.includes(photographer.id) ? "fill-red-500 text-red-500" : "text-white"
                          }`}
                        />
                      </motion.div>
                    </motion.button>

                    {/* Verified Badge */}
                    {photographer.verified && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        <Badge className="absolute top-3 left-3 bg-primary text-black">Verified</Badge>
                      </motion.div>
                    )}
                  </div>

                  <CardContent className={`p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, j) => (
                          <motion.div
                            key={j}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 + index * 0.1 + j * 0.05 }}
                          >
                            <Star
                              className={`h-4 w-4 ${
                                j < Math.floor(photographer.rating) ? "fill-primary text-primary" : "text-gray-600"
                              }`}
                            />
                          </motion.div>
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {photographer.rating} ({photographer.reviews} reviews)
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-semibold mb-1">{photographer.name}</h3>
                    <p className="text-primary font-medium mb-2">{photographer.specialization}</p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{photographer.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-primary font-semibold">${photographer.price}/hr</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {photographer.tags.map((tag, tagIndex) => (
                        <motion.div
                          key={tag}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.7 + index * 0.1 + tagIndex * 0.05 }}
                        >
                          <Badge variant="secondary" className="text-xs bg-white/10 text-white">
                            {tag}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <motion.div className="flex-1" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button asChild className="w-full bg-primary text-black hover:bg-primary/90">
                          <Link href={`/dashboard/photographer/${photographer.id}`}>View Profile</Link>
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          variant="outline"
                          className="border-primary text-primary hover:bg-primary hover:text-black bg-transparent"
                        >
                          <Calendar className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* No Results */}
        <AnimatePresence>
          {filteredPhotographers.length === 0 && (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatDelay: 3,
                }}
              >
                <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              </motion.div>
              <h3 className="font-serif text-2xl font-semibold mb-2">No photographers found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or browse all photographers
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("All")
                  }}
                  className="bg-primary text-black hover:bg-primary/90"
                >
                  Clear Filters
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
