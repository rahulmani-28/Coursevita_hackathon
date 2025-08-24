"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  Shield,
  Search,
  Filter,
  Eye,
  Calendar,
  Clock,
  MapPin,
  DollarSign,
  CheckCircle,
  XCircle,
  AlertCircle,
  MessageCircle,
} from "lucide-react"
import Link from "next/link"

const bookings = [
  {
    id: 1,
    client: {
      name: "Emily & Michael",
      email: "emily.michael@email.com",
      phone: "+1 (555) 123-4567",
    },
    photographer: {
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
    },
    type: "Wedding Photography",
    date: "2024-02-15",
    time: "2:00 PM",
    duration: "6 hours",
    location: "Central Park, NYC",
    status: "confirmed",
    amount: 1800,
    platformFee: 180,
    bookingDate: "2024-01-20",
    notes: "Engagement photoshoot in Central Park. Looking for natural, candid shots with the fall foliage.",
  },
  {
    id: 2,
    client: {
      name: "TechCorp Inc.",
      email: "events@techcorp.com",
      phone: "+1 (555) 987-6543",
    },
    photographer: {
      name: "Michael Chen",
      email: "michael.chen@email.com",
    },
    type: "Corporate Event",
    date: "2024-02-12",
    time: "10:00 AM",
    duration: "4 hours",
    location: "Downtown Office Building",
    status: "completed",
    amount: 1200,
    platformFee: 120,
    bookingDate: "2024-01-25",
    notes: "Annual company meeting and team building event. Need photos of presentations and networking.",
  },
  {
    id: 3,
    client: {
      name: "Jessica Chen",
      email: "jessica.chen@email.com",
      phone: "+1 (555) 456-7890",
    },
    photographer: {
      name: "Emma Rodriguez",
      email: "emma.rodriguez@email.com",
    },
    type: "Portrait Session",
    date: "2024-02-08",
    time: "3:00 PM",
    duration: "2 hours",
    location: "Brooklyn Studio",
    status: "completed",
    amount: 600,
    platformFee: 60,
    bookingDate: "2024-01-15",
    notes: "Professional headshots for LinkedIn and company website.",
  },
  {
    id: 4,
    client: {
      name: "David & Amanda",
      email: "david.amanda@email.com",
      phone: "+1 (555) 234-5678",
    },
    photographer: {
      name: "Lisa Thompson",
      email: "lisa.thompson@email.com",
    },
    type: "Engagement Session",
    date: "2024-02-20",
    time: "5:00 PM",
    duration: "3 hours",
    location: "Brooklyn Bridge",
    status: "pending",
    amount: 900,
    platformFee: 90,
    bookingDate: "2024-02-01",
    notes: "Golden hour engagement session at Brooklyn Bridge. Want romantic, cinematic shots.",
  },
  {
    id: 5,
    client: {
      name: "Fashion Week LLC",
      email: "bookings@fashionweek.com",
      phone: "+1 (555) 345-6789",
    },
    photographer: {
      name: "James Wilson",
      email: "james.wilson@email.com",
    },
    type: "Fashion Event",
    date: "2024-01-30",
    time: "7:00 PM",
    duration: "5 hours",
    location: "Manhattan Event Space",
    status: "cancelled",
    amount: 2500,
    platformFee: 250,
    bookingDate: "2024-01-10",
    notes: "Fashion show coverage including runway shots and backstage moments.",
  },
]

export default function AdminBookings() {
  const [activeTab, setActiveTab] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBooking, setSelectedBooking] = useState<any>(null)

  const filteredBookings = bookings.filter((booking) => {
    const matchesTab = activeTab === "all" || booking.status === activeTab
    const matchesSearch =
      booking.client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.photographer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.type.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "completed":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "cancelled":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <AlertCircle className="h-4 w-4" />
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      case "cancelled":
        return <XCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const totalRevenue = filteredBookings.reduce((sum, booking) => sum + booking.amount, 0)
  const totalPlatformFees = filteredBookings.reduce((sum, booking) => sum + booking.platformFee, 0)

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
              <Link href="/admin/photographers" className="text-muted-foreground hover:text-white transition-colors">
                Photographers
              </Link>
              <Link href="/admin/bookings" className="text-primary font-medium">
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
          <h1 className="font-serif text-4xl font-bold mb-2">Booking Management</h1>
          <p className="text-muted-foreground text-lg">Monitor and manage all platform bookings</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Bookings</p>
                  <p className="text-3xl font-bold text-primary">{filteredBookings.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Revenue</p>
                  <p className="text-3xl font-bold text-primary">${totalRevenue.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Platform Fees</p>
                  <p className="text-3xl font-bold text-primary">${totalPlatformFees.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Avg. Booking</p>
                  <p className="text-3xl font-bold text-primary">
                    ${Math.round(totalRevenue / filteredBookings.length || 0)}
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="glass-card p-6 rounded-xl mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search bookings..."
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
            <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              All ({bookings.length})
            </TabsTrigger>
            <TabsTrigger value="pending" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              Pending ({bookings.filter((b) => b.status === "pending").length})
            </TabsTrigger>
            <TabsTrigger value="confirmed" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              Confirmed ({bookings.filter((b) => b.status === "confirmed").length})
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              Completed ({bookings.filter((b) => b.status === "completed").length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-6">
            {filteredBookings.length === 0 ? (
              <Card className="glass-card text-center p-12">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-serif text-2xl font-semibold mb-2">No bookings found</h3>
                <p className="text-muted-foreground">
                  {activeTab === "all" ? "No bookings in the system yet." : `No ${activeTab} bookings at the moment.`}
                </p>
              </Card>
            ) : (
              filteredBookings.map((booking) => (
                <Card key={booking.id} className="glass-card">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="font-serif text-xl">{booking.client.name}</CardTitle>
                        <p className="text-primary">{booking.type}</p>
                        <p className="text-sm text-muted-foreground">with {booking.photographer.name}</p>
                      </div>
                      <Badge className={`${getStatusColor(booking.status)} border`}>
                        {getStatusIcon(booking.status)}
                        <span className="ml-1 capitalize">{booking.status}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>{new Date(booking.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>
                          {booking.time} ({booking.duration})
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{booking.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-primary" />
                        <span>
                          ${booking.amount} (${booking.platformFee} fee)
                        </span>
                      </div>
                    </div>

                    {booking.notes && (
                      <div className="bg-white/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Project Details:</h4>
                        <p className="text-muted-foreground text-sm">{booking.notes}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="text-sm text-muted-foreground">
                        Booked: {new Date(booking.bookingDate).toLocaleDateString()}
                      </div>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-white/20 hover:bg-white/10 bg-transparent"
                              onClick={() => setSelectedBooking(booking)}
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="glass-card border-white/20 text-white max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="font-serif text-2xl">Booking Details</DialogTitle>
                            </DialogHeader>
                            {selectedBooking && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <strong>Client:</strong> {selectedBooking.client.name}
                                  </div>
                                  <div>
                                    <strong>Photographer:</strong> {selectedBooking.photographer.name}
                                  </div>
                                  <div>
                                    <strong>Email:</strong> {selectedBooking.client.email}
                                  </div>
                                  <div>
                                    <strong>Phone:</strong> {selectedBooking.client.phone}
                                  </div>
                                  <div>
                                    <strong>Date:</strong> {new Date(selectedBooking.date).toLocaleDateString()}
                                  </div>
                                  <div>
                                    <strong>Time:</strong> {selectedBooking.time}
                                  </div>
                                  <div>
                                    <strong>Duration:</strong> {selectedBooking.duration}
                                  </div>
                                  <div>
                                    <strong>Location:</strong> {selectedBooking.location}
                                  </div>
                                  <div>
                                    <strong>Amount:</strong> ${selectedBooking.amount}
                                  </div>
                                  <div>
                                    <strong>Platform Fee:</strong> ${selectedBooking.platformFee}
                                  </div>
                                </div>
                                <div>
                                  <strong>Notes:</strong>
                                  <p className="text-muted-foreground mt-1">{selectedBooking.notes}</p>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-white/20 hover:bg-white/10 bg-transparent"
                        >
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
