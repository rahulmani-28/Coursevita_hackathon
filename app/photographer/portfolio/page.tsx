"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Camera, Upload, Plus, Trash2, Edit, Play, ImageIcon, Video } from "lucide-react"
import Link from "next/link"

const portfolioItems = [
  {
    id: 1,
    type: "image",
    title: "Central Park Wedding",
    description: "Beautiful autumn wedding ceremony in Central Park",
    url: "/photographer-portfolio.png?height=400&width=600&query=wedding photography 1",
    category: "Wedding",
    featured: true,
  },
  {
    id: 2,
    type: "image",
    title: "Brooklyn Bridge Engagement",
    description: "Romantic engagement session at golden hour",
    url: "/photographer-portfolio.png?height=400&width=600&query=engagement photography",
    category: "Engagement",
    featured: false,
  },
  {
    id: 3,
    type: "video",
    title: "Wedding Highlight Reel",
    description: "Cinematic wedding highlight video",
    url: "/placeholder.mp4",
    thumbnail: "/photographer-portfolio.png?height=400&width=600&query=wedding video thumbnail",
    category: "Wedding",
    featured: true,
  },
  {
    id: 4,
    type: "image",
    title: "Corporate Headshots",
    description: "Professional headshots for tech company",
    url: "/photographer-portfolio.png?height=400&width=600&query=corporate headshots",
    category: "Corporate",
    featured: false,
  },
  {
    id: 5,
    type: "image",
    title: "Fashion Portrait Session",
    description: "Studio fashion photography with dramatic lighting",
    url: "/photographer-portfolio.png?height=400&width=600&query=fashion photography",
    category: "Fashion",
    featured: false,
  },
  {
    id: 6,
    type: "image",
    title: "Family Portrait",
    description: "Outdoor family session in natural setting",
    url: "/photographer-portfolio.png?height=400&width=600&query=family photography",
    category: "Family",
    featured: false,
  },
]

export default function PhotographerPortfolio() {
  const [items, setItems] = useState(portfolioItems)
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)
  const [newItem, setNewItem] = useState({
    title: "",
    description: "",
    category: "",
    type: "image",
    featured: false,
  })

  const categories = ["Wedding", "Engagement", "Corporate", "Fashion", "Family", "Event", "Portrait"]

  const handleDeleteItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const handleToggleFeatured = (id: number) => {
    setItems(items.map((item) => (item.id === id ? { ...item, featured: !item.featured } : item)))
  }

  const handleAddItem = () => {
    const newId = Math.max(...items.map((item) => item.id)) + 1
    const item = {
      id: newId,
      ...newItem,
      url: "/photographer-portfolio.png?height=400&width=600&query=new portfolio item",
      thumbnail:
        newItem.type === "video" ? "/photographer-portfolio.png?height=400&width=600&query=video thumbnail" : undefined,
    }
    setItems([...items, item])
    setNewItem({ title: "", description: "", category: "", type: "image", featured: false })
    setIsAddingNew(false)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="glass border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Camera className="h-8 w-8 text-primary" />
              <span className="font-serif text-2xl font-bold">PhotoBook</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/photographer" className="text-muted-foreground hover:text-white transition-colors">
                Dashboard
              </Link>
              <Link href="/photographer/bookings" className="text-muted-foreground hover:text-white transition-colors">
                Bookings
              </Link>
              <Link href="/photographer/profile" className="text-muted-foreground hover:text-white transition-colors">
                Profile
              </Link>
              <Link href="/photographer/portfolio" className="text-primary font-medium">
                Portfolio
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-white">
                Settings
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
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-serif text-4xl font-bold mb-2">Portfolio Management</h1>
            <p className="text-muted-foreground text-lg">Showcase your best work to attract clients</p>
          </div>
          <Dialog open={isAddingNew} onOpenChange={setIsAddingNew}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-black hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                Add New Item
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-white/20 text-white max-w-2xl">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl">Add Portfolio Item</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={newItem.title}
                      onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                      className="bg-white/5 border-white/20 focus:border-primary"
                      placeholder="e.g., Central Park Wedding"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <select
                      id="category"
                      value={newItem.category}
                      onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                      className="w-full p-2 bg-white/5 border border-white/20 rounded-md focus:border-primary text-white"
                    >
                      <option value="">Select category</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat} className="bg-black">
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newItem.description}
                    onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                    className="bg-white/5 border-white/20 focus:border-primary"
                    placeholder="Brief description of the project..."
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Type</Label>
                    <select
                      id="type"
                      value={newItem.type}
                      onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                      className="w-full p-2 bg-white/5 border border-white/20 rounded-md focus:border-primary text-white"
                    >
                      <option value="image" className="bg-black">
                        Image
                      </option>
                      <option value="video" className="bg-black">
                        Video
                      </option>
                    </select>
                  </div>
                  <div className="flex items-center space-x-2 pt-6">
                    <input
                      id="featured"
                      type="checkbox"
                      checked={newItem.featured}
                      onChange={(e) => setNewItem({ ...newItem, featured: e.target.checked })}
                      className="rounded border-white/20 bg-white/5 text-primary focus:ring-primary"
                    />
                    <Label htmlFor="featured">Featured item</Label>
                  </div>
                </div>
                <div className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-2">Upload your {newItem.type}</p>
                  <Button variant="outline" className="border-white/20 hover:bg-white/10 bg-transparent">
                    Choose File
                  </Button>
                </div>
                <div className="flex gap-2 justify-end">
                  <Button
                    variant="outline"
                    onClick={() => setIsAddingNew(false)}
                    className="border-white/20 hover:bg-white/10 bg-transparent"
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleAddItem} className="bg-primary text-black hover:bg-primary/90">
                    Add Item
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="glass-card text-center p-4">
            <div className="text-2xl font-bold text-primary">{items.length}</div>
            <div className="text-sm text-muted-foreground">Total Items</div>
          </Card>
          <Card className="glass-card text-center p-4">
            <div className="text-2xl font-bold text-primary">{items.filter((item) => item.featured).length}</div>
            <div className="text-sm text-muted-foreground">Featured</div>
          </Card>
          <Card className="glass-card text-center p-4">
            <div className="text-2xl font-bold text-primary">
              {items.filter((item) => item.type === "image").length}
            </div>
            <div className="text-sm text-muted-foreground">Images</div>
          </Card>
          <Card className="glass-card text-center p-4">
            <div className="text-2xl font-bold text-primary">
              {items.filter((item) => item.type === "video").length}
            </div>
            <div className="text-sm text-muted-foreground">Videos</div>
          </Card>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <Card key={item.id} className="glass-card p-0 overflow-hidden group">
              <div className="relative">
                <img
                  src={item.type === "video" ? item.thumbnail : item.url}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black/50 backdrop-blur-sm rounded-full p-3">
                      <Play className="h-6 w-6 text-white" />
                    </div>
                  </div>
                )}
                {item.featured && (
                  <div className="absolute top-2 left-2">
                    <div className="bg-primary text-black px-2 py-1 rounded text-xs font-medium">Featured</div>
                  </div>
                )}
                <div className="absolute top-2 right-2">
                  <div className="bg-black/50 backdrop-blur-sm rounded px-2 py-1 text-xs">
                    {item.type === "video" ? <Video className="h-3 w-3" /> : <ImageIcon className="h-3 w-3" />}
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/20 hover:bg-white/10 bg-black/50 backdrop-blur-sm"
                    onClick={() => setSelectedItem(item)}
                  >
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-red-500 text-red-400 hover:bg-red-500/10 bg-black/50 backdrop-blur-sm"
                    onClick={() => handleDeleteItem(item.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium">{item.title}</h3>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleToggleFeatured(item.id)}
                    className={item.featured ? "text-primary" : "text-muted-foreground"}
                  >
                    ★
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-white/10 px-2 py-1 rounded">{item.category}</span>
                  <span className="text-xs text-muted-foreground capitalize">{item.type}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {items.length === 0 && (
          <Card className="glass-card text-center p-12">
            <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-semibold mb-2">No portfolio items yet</h3>
            <p className="text-muted-foreground mb-6">Start building your portfolio by adding your best work</p>
            <Button onClick={() => setIsAddingNew(true)} className="bg-primary text-black hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Item
            </Button>
          </Card>
        )}
      </div>

      {/* Edit Item Modal */}
      {selectedItem && (
        <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
          <DialogContent className="glass-card border-white/20 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">Edit Portfolio Item</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="editTitle">Title</Label>
                  <Input
                    id="editTitle"
                    value={selectedItem.title}
                    onChange={(e) => setSelectedItem({ ...selectedItem, title: e.target.value })}
                    className="bg-white/5 border-white/20 focus:border-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="editCategory">Category</Label>
                  <select
                    id="editCategory"
                    value={selectedItem.category}
                    onChange={(e) => setSelectedItem({ ...selectedItem, category: e.target.value })}
                    className="w-full p-2 bg-white/5 border border-white/20 rounded-md focus:border-primary text-white"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat} className="bg-black">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="editDescription">Description</Label>
                <Textarea
                  id="editDescription"
                  value={selectedItem.description}
                  onChange={(e) => setSelectedItem({ ...selectedItem, description: e.target.value })}
                  className="bg-white/5 border-white/20 focus:border-primary"
                />
              </div>
              <div className="flex items-center space-x-2">
                <input
                  id="editFeatured"
                  type="checkbox"
                  checked={selectedItem.featured}
                  onChange={(e) => setSelectedItem({ ...selectedItem, featured: e.target.checked })}
                  className="rounded border-white/20 bg-white/5 text-primary focus:ring-primary"
                />
                <Label htmlFor="editFeatured">Featured item</Label>
              </div>
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  onClick={() => setSelectedItem(null)}
                  className="border-white/20 hover:bg-white/10 bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setItems(items.map((item) => (item.id === selectedItem.id ? selectedItem : item)))
                    setSelectedItem(null)
                  }}
                  className="bg-primary text-black hover:bg-primary/90"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
