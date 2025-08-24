"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Shield, Search, Filter, Eye, CheckCircle, XCircle, AlertCircle, Camera, MapPin, Calendar } from "lucide-react"
import Link from "next/link"

const photographers = [
  {
    id: 1,
    name: "Michael Chen",
    email: "michael.chen@email.com",
    specialization: "Corporate Photography",
    experience: "5+ years",
    location: "San Francisco, CA",
    appliedDate: "2024-02-01",
    portfolio: 8,
    status: "pending",
    bio: "Experienced corporate photographer specializing in executive headshots and company events.",
    hourlyRate: 199,
    equipment: ["Canon EOS R5", "Professional Lighting Kit"],
  },
  {
    id: 2,
    name: "Lisa Thompson",
    email: "lisa.thompson@email.com",
    specialization: "Lifestyle Photography",
    experience: "3+ years",
    location: "Austin, TX",
    appliedDate: "2024-01-28",
    portfolio: 12,
    status: "pending",
    bio: "Creative lifestyle photographer with a passion for capturing authentic moments and natural beauty.",
    hourlyRate: 179,
    equipment: ["Sony A7R IV", "Drone", "Natural Light Setup"],
  },
  {
    id: 3,
    name: "James Wilson",
    email: "james.wilson@email.com",
    specialization: "Commercial Photography",
    experience: "7+ years",
    location: "Seattle, WA",
    appliedDate: "2024-01-25",
    portfolio: 15,
    status: "pending",
    bio: "Commercial photographer with extensive experience in product photography and architectural shoots.",
    hourlyRate: 399,
    equipment: ["Canon EOS R5", "Medium Format Camera", "Studio Lighting"],
  },
  {
    id: 4,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    specialization: "Wedding Photography",
    experience: "8+ years",
    location: "New York, NY",
    appliedDate: "2024-01-15",
    portfolio: 25,
    status: "approved",
    bio: "Award-winning wedding photographer with over 8 years of experience capturing love stories.",
    hourlyRate: 299,
    equipment: ["Canon EOS R5", "Sony A7R IV", "Professional Lighting Kit"],
  },
  {
    id: 5,
    name: "Emma Rodriguez",
    email: "emma.rodriguez@email.com",
    specialization: "Fashion Photography",
    experience: "6+ years",
    location: "Los Angeles, CA",
    appliedDate: "2024-01-10",
    portfolio: 20,
    status: "approved",
    bio: "Fashion photographer working with top brands and modeling agencies in Los Angeles.",
    hourlyRate: 349,
    equipment: ["Medium Format Camera", "Studio Lighting", "Fashion Accessories"],
  },
]

export default function AdminPhotographers() {
  const [activeTab, setActiveTab] = useState("pending")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPhotographer, setSelectedPhotographer] = useState<any>(null)
  const [rejectionReason, setRejectionReason] = useState("")

  const filteredPhotographers = photographers.filter((photographer) => {
    const matchesTab = activeTab === "all" || photographer.status === activeTab
    const matchesSearch =
      photographer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      photographer.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      photographer.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "rejected":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <AlertCircle className="h-4 w-4" />
      case "rejected":
        return <XCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const handleApprove = (photographerId: number) => {
    // Handle approve logic
    console.log("Approving photographer:", photographerId)
    setSelectedPhotographer(null)
  }

  const handleReject = (photographerId: number) => {
    // Handle reject logic
    console.log("Rejecting photographer:", photographerId, "Reason:", rejectionReason)
    setSelectedPhotographer(null)
    setRejectionReason("")
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="glass border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="font-serif text-2xl font-bold">PhotoBook Admin</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/admin" className="text-muted-foreground hover:text-white transition-colors">
                Dashboard
              </Link>
              <Link href="/admin/photographers" className="text-primary font-medium">
                Photographers
              </Link>
              <Link href="/admin/bookings" className="text-muted-foreground hover:text-white transition-colors">
                Bookings
              </Link>
              <Link href="/admin/users" className="text-muted-foreground hover:text-white transition-colors">
                Users
              </Link>
              <Link href="/admin/analytics" className="text-muted-foreground hover:text-white transition-colors">
                Analytics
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
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold mb-2">Photographer Management</h1>
          <p className="text-muted-foreground text-lg">Review and manage photographer applications</p>
        </div>

        {/* Search and Filters */}
        <div className="glass-card p-6 rounded-xl mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search photographers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/5 border-white/20 focus:border-primary"
              />
            </div>
            <Button variant="outline" className="border-white/20 bg-white/5 hover:bg-white/10">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="glass-card p-1">
            <TabsTrigger value="pending" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              Pending ({photographers.filter((p) => p.status === "pending").length})
            </TabsTrigger>
            <TabsTrigger value="approved" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              Approved ({photographers.filter((p) => p.status === "approved").length})
            </TabsTrigger>
            <TabsTrigger value="rejected" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              Rejected ({photographers.filter((p) => p.status === "rejected").length})
            </TabsTrigger>
            <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              All ({photographers.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-6">
            {filteredPhotographers.length === 0 ? (
              <Card className="glass-card text-center p-12">
                <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-serif text-2xl font-semibold mb-2">No photographers found</h3>
                <p className="text-muted-foreground">
                  {activeTab === "all"
                    ? "No photographers in the system yet."
                    : `No ${activeTab} photographers at the moment.`}
                </p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredPhotographers.map((photographer) => (
                  <Card key={photographer.id} className="glass-card">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <img
                            src="/photographer-portfolio.png?height=60&width=60&query=photographer headshot"
                            alt={photographer.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div>
                            <CardTitle className="font-serif text-xl">{photographer.name}</CardTitle>
                            <p className="text-primary">{photographer.specialization}</p>
                          </div>
                        </div>
                        <Badge className={`${getStatusColor(photographer.status)} border`}>
                          {getStatusIcon(photographer.status)}
                          <span className="ml-1 capitalize">{photographer.status}</span>
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span>{photographer.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span>{photographer.experience}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Camera className="h-4 w-4 text-primary" />
                          <span>{photographer.portfolio} portfolio items</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-primary font-semibold">${photographer.hourlyRate}/hr</span>
                        </div>
                      </div>

                      <div className="bg-white/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Bio:</h4>
                        <p className="text-muted-foreground text-sm">{photographer.bio}</p>
                      </div>

                      <div className="bg-white/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Equipment:</h4>
                        <div className="flex flex-wrap gap-2">
                          {photographer.equipment.map((item, index) => (
                            <Badge key={index} variant="secondary" className="bg-white/10 text-white text-xs">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <div className="text-sm text-muted-foreground">
                          Applied: {new Date(photographer.appliedDate).toLocaleDateString()}
                        </div>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-white/20 hover:bg-white/10 bg-transparent"
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="glass-card border-white/20 text-white max-w-2xl">
                              <DialogHeader>
                                <DialogTitle className="font-serif text-2xl">{photographer.name}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <strong>Email:</strong> {photographer.email}
                                  </div>
                                  <div>
                                    <strong>Location:</strong> {photographer.location}
                                  </div>
                                  <div>
                                    <strong>Experience:</strong> {photographer.experience}
                                  </div>
                                  <div>
                                    <strong>Hourly Rate:</strong> ${photographer.hourlyRate}
                                  </div>
                                </div>
                                <div>
                                  <strong>Bio:</strong>
                                  <p className="text-muted-foreground mt-1">{photographer.bio}</p>
                                </div>
                                <div>
                                  <strong>Portfolio:</strong> {photographer.portfolio} items
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>

                          {photographer.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                className="bg-primary text-black hover:bg-primary/90"
                                onClick={() => handleApprove(photographer.id)}
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Approve
                              </Button>
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="border-red-500 text-red-400 hover:bg-red-500/10 bg-transparent"
                                    onClick={() => setSelectedPhotographer(photographer)}
                                  >
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Reject
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="glass-card border-white/20 text-white">
                                  <DialogHeader>
                                    <DialogTitle className="font-serif text-xl">Reject Application</DialogTitle>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <p>You're about to reject {photographer.name}'s application.</p>
                                    <div>
                                      <label className="block text-sm font-medium mb-2">
                                        Reason for rejection (optional):
                                      </label>
                                      <Textarea
                                        placeholder="Please provide a reason for rejection..."
                                        value={rejectionReason}
                                        onChange={(e) => setRejectionReason(e.target.value)}
                                        className="bg-white/5 border-white/20 focus:border-primary"
                                      />
                                    </div>
                                    <div className="flex gap-2 justify-end">
                                      <Button
                                        variant="outline"
                                        onClick={() => setSelectedPhotographer(null)}
                                        className="border-white/20 hover:bg-white/10 bg-transparent"
                                      >
                                        Cancel
                                      </Button>
                                      <Button
                                        onClick={() => handleReject(photographer.id)}
                                        variant="outline"
                                        className="border-red-500 text-red-400 hover:bg-red-500/10 bg-transparent"
                                      >
                                        Confirm Reject
                                      </Button>
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
