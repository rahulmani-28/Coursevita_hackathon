"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
  Camera,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  CheckCircle,
  XCircle,
  AlertCircle,
  DollarSign,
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
    type: "Wedding Photography",
    date: "2024-02-15",
    time: "2:00 PM",
    duration: "6 hours",
    location: "Central Park, NYC",
    status: "pending",
    price: 1800,
    bookingDate: "2024-01-20",
    notes:
      "Engagement photoshoot in Central Park. Looking for natural, candid shots with the fall foliage. We'd like a mix of posed and candid shots.",
    requirements: ["Outdoor shooting", "Natural lighting", "Candid style", "Couple portraits"],
  },
  {
    id: 2,
    client: {
      name: "TechCorp Inc.",
      email: "events@techcorp.com",
      phone: "+1 (555) 987-6543",
    },
    type: "Corporate Event",
    date: "2024-02-12",
    time: "10:00 AM",
    duration: "4 hours",
    location: "Downtown Office Building",
    status: "confirmed",
    price: 1200,
    bookingDate: "2024-01-25",
    notes:
      "Annual company meeting and team building event. Need photos of presentations, networking, and group activities.",
    requirements: ["Indoor shooting", "Professional attire", "Group photos", "Event coverage"],
  },
  {
    id: 3,
    client: {
      name: "Jessica Chen",
      email: "jessica.chen@email.com",
      phone: "+1 (555) 456-7890",
    },
    type: "Portrait Session",
    date: "2024-02-08",
    time: "3:00 PM",
    duration: "2 hours",
    location: "Brooklyn Studio",
    status: "completed",
    price: 600,
    bookingDate: "2024-01-15",
    notes: "Professional headshots for LinkedIn and company website. Need clean, professional look.",
    requirements: ["Studio lighting", "Professional headshots", "Multiple outfits", "High resolution"],
  },
  {
    id: 4,
    client: {
      name: "David & Amanda",
      email: "david.amanda@email.com",
      phone: "+1 (555) 234-5678",
    },
    type: "Engagement Session",
    date: "2024-02-05",
    time: "5:00 PM",
    duration: "3 hours",
    location: "Brooklyn Bridge",
    status: "completed",
    price: 900,
    bookingDate: "2024-01-10",
    notes: "Golden hour engagement session at Brooklyn Bridge. Want romantic, cinematic shots.",
    requirements: ["Golden hour", "Romantic style", "Urban backdrop", "Couple portraits"],
  },
]

export default function PhotographerBookings() {
  const [activeTab, setActiveTab] = useState("all")
  const [selectedBooking, setSelectedBooking] = useState<any>(null)
  const [responseMessage, setResponseMessage] = useState("")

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

  const filteredBookings = bookings.filter((booking) => {
    if (activeTab === "all") return true
    return booking.status === activeTab
  })

  const handleAcceptBooking = (bookingId: number) => {
    // Handle accept booking logic
    console.log("Accepting booking:", bookingId, "Message:", responseMessage)
    setSelectedBooking(null)
    setResponseMessage("")
  }

  const handleDeclineBooking = (bookingId: number) => {
    // Handle decline booking logic
    console.log("Declining booking:", bookingId, "Message:", responseMessage)
    setSelectedBooking(null)
    setResponseMessage("")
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
              <Link href="/photographer/bookings" className="text-primary font-medium">
                Bookings
              </Link>
              <Link href="/photographer/profile" className="text-muted-foreground hover:text-white transition-colors">
                Profile
              </Link>
              <Link href="/photographer/portfolio" className="text-muted-foreground hover:text-white transition-colors">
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
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold mb-2">Manage Bookings</h1>
          <p className="text-muted-foreground text-lg">Review and respond to client booking requests</p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="glass-card p-1">
            <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              All Bookings ({bookings.length})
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
                  {activeTab === "all" ? "You don't have any bookings yet." : `No ${activeTab} bookings at the moment.`}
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
                      </div>
                      <Badge className={`${getStatusColor(booking.status)} border`}>
                        {getStatusIcon(booking.status)}
                        <span className="ml-1 capitalize">{booking.status}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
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
                    </div>

                    <div className="bg-white/5 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Client Details:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                        <div>Email: {booking.client.email}</div>
                        <div>Phone: {booking.client.phone}</div>
                      </div>
                    </div>

                    {booking.notes && (
                      <div className="bg-white/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Project Details:</h4>
                        <p className="text-muted-foreground text-sm mb-3">{booking.notes}</p>
                        <div className="flex flex-wrap gap-2">
                          {booking.requirements.map((req, index) => (
                            <Badge key={index} variant="secondary" className="bg-white/10 text-white text-xs">
                              {req}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-primary" />
                        <span className="text-2xl font-bold text-primary">${booking.price}</span>
                      </div>
                      <div className="flex gap-2">
                        {booking.status === "pending" && (
                          <>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  size="sm"
                                  className="bg-primary text-black hover:bg-primary/90"
                                  onClick={() => setSelectedBooking(booking)}
                                >
                                  Accept
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="glass-card border-white/20 text-white">
                                <DialogHeader>
                                  <DialogTitle className="font-serif text-xl">Accept Booking</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <p>You're about to accept the booking from {booking.client.name}.</p>
                                  <div>
                                    <label className="block text-sm font-medium mb-2">
                                      Message to client (optional):
                                    </label>
                                    <Textarea
                                      placeholder="Thank you for choosing me for your photography needs..."
                                      value={responseMessage}
                                      onChange={(e) => setResponseMessage(e.target.value)}
                                      className="bg-white/5 border-white/20 focus:border-primary"
                                    />
                                  </div>
                                  <div className="flex gap-2 justify-end">
                                    <Button
                                      variant="outline"
                                      onClick={() => setSelectedBooking(null)}
                                      className="border-white/20 hover:bg-white/10 bg-transparent"
                                    >
                                      Cancel
                                    </Button>
                                    <Button
                                      onClick={() => handleAcceptBooking(booking.id)}
                                      className="bg-primary text-black hover:bg-primary/90"
                                    >
                                      Confirm Accept
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-red-500 text-red-400 hover:bg-red-500/10 bg-transparent"
                                  onClick={() => setSelectedBooking(booking)}
                                >
                                  Decline
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="glass-card border-white/20 text-white">
                                <DialogHeader>
                                  <DialogTitle className="font-serif text-xl">Decline Booking</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <p>You're about to decline the booking from {booking.client.name}.</p>
                                  <div>
                                    <label className="block text-sm font-medium mb-2">
                                      Reason for declining (optional):
                                    </label>
                                    <Textarea
                                      placeholder="I'm sorry, but I'm not available on that date..."
                                      value={responseMessage}
                                      onChange={(e) => setResponseMessage(e.target.value)}
                                      className="bg-white/5 border-white/20 focus:border-primary"
                                    />
                                  </div>
                                  <div className="flex gap-2 justify-end">
                                    <Button
                                      variant="outline"
                                      onClick={() => setSelectedBooking(null)}
                                      className="border-white/20 hover:bg-white/10 bg-transparent"
                                    >
                                      Cancel
                                    </Button>
                                    <Button
                                      onClick={() => handleDeclineBooking(booking.id)}
                                      variant="outline"
                                      className="border-red-500 text-red-400 hover:bg-red-500/10 bg-transparent"
                                    >
                                      Confirm Decline
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </>
                        )}
                        {(booking.status === "confirmed" || booking.status === "completed") && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-white/20 hover:bg-white/10 bg-transparent"
                          >
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Message
                          </Button>
                        )}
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
