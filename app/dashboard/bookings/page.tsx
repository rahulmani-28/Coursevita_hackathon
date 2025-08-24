"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Camera, Calendar, Clock, MapPin, MessageCircle, Star, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

const bookings = [
  {
    id: 1,
    photographer: {
      name: "Sarah Johnson",
      image: "/photographer-portfolio.png?height=100&width=100&query=photographer headshot",
      specialization: "Wedding Photography",
    },
    date: "2024-02-15",
    time: "2:00 PM",
    duration: "4 hours",
    location: "Central Park, NYC",
    status: "confirmed",
    price: 1196,
    bookingDate: "2024-01-20",
    notes: "Engagement photoshoot in Central Park. Looking for natural, candid shots with the fall foliage.",
  },
  {
    id: 2,
    photographer: {
      name: "Michael Chen",
      image: "/photographer-portfolio.png?height=100&width=100&query=photographer headshot 2",
      specialization: "Corporate Photography",
    },
    date: "2024-02-08",
    time: "10:00 AM",
    duration: "2 hours",
    location: "Downtown Office Building",
    status: "pending",
    price: 398,
    bookingDate: "2024-01-25",
    notes: "Corporate headshots for the marketing team. Need professional, clean backgrounds.",
  },
  {
    id: 3,
    photographer: {
      name: "Emma Rodriguez",
      image: "/photographer-portfolio.png?height=100&width=100&query=photographer headshot 3",
      specialization: "Fashion Photography",
    },
    date: "2024-01-28",
    time: "3:00 PM",
    duration: "3 hours",
    location: "Brooklyn Studio",
    status: "completed",
    price: 1047,
    bookingDate: "2024-01-15",
    notes: "Fashion portfolio shoot for modeling agency. Need variety of looks and styles.",
    rating: 5,
    review: "Emma was absolutely fantastic! Professional, creative, and delivered stunning results.",
  },
  {
    id: 4,
    photographer: {
      name: "David Kim",
      image: "/photographer-portfolio.png?height=100&width=100&query=photographer headshot 4",
      specialization: "Event Photography",
    },
    date: "2024-01-20",
    time: "6:00 PM",
    duration: "5 hours",
    location: "Grand Ballroom Hotel",
    status: "cancelled",
    price: 1245,
    bookingDate: "2024-01-10",
    notes: "Corporate gala event. Need coverage of speeches, networking, and award ceremony.",
  },
]

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState("all")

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
              <Link href="/dashboard" className="text-muted-foreground hover:text-white transition-colors">
                Browse
              </Link>
              <Link href="/dashboard/bookings" className="text-primary font-medium">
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
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold mb-2">My Bookings</h1>
          <p className="text-muted-foreground text-lg">Manage your photography sessions</p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="glass-card p-1">
            <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              All Bookings
            </TabsTrigger>
            <TabsTrigger value="pending" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              Pending
            </TabsTrigger>
            <TabsTrigger value="confirmed" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              Confirmed
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              Completed
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-6">
            {filteredBookings.length === 0 ? (
              <Card className="glass-card text-center p-12">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-serif text-2xl font-semibold mb-2">No bookings found</h3>
                <p className="text-muted-foreground mb-6">
                  {activeTab === "all"
                    ? "You haven't made any bookings yet. Start by browsing photographers."
                    : `No ${activeTab} bookings at the moment.`}
                </p>
                <Button asChild className="bg-primary text-black hover:bg-primary/90">
                  <Link href="/dashboard">Browse Photographers</Link>
                </Button>
              </Card>
            ) : (
              filteredBookings.map((booking) => (
                <Card key={booking.id} className="glass-card">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <img
                          src={booking.photographer.image || "/placeholder.svg"}
                          alt={booking.photographer.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                        <div>
                          <CardTitle className="font-serif text-xl">{booking.photographer.name}</CardTitle>
                          <p className="text-primary">{booking.photographer.specialization}</p>
                        </div>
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

                    {booking.notes && (
                      <div className="bg-white/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Project Details:</h4>
                        <p className="text-muted-foreground text-sm">{booking.notes}</p>
                      </div>
                    )}

                    {booking.status === "completed" && booking.review && (
                      <div className="bg-white/5 p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium">Your Review:</h4>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, j) => (
                              <Star
                                key={j}
                                className={`h-4 w-4 ${
                                  j < (booking.rating || 0) ? "fill-primary text-primary" : "text-gray-600"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-muted-foreground text-sm">{booking.review}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="text-2xl font-bold text-primary">${booking.price}</div>
                      <div className="flex gap-2">
                        {booking.status === "pending" && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-red-500 text-red-400 hover:bg-red-500/10 bg-transparent"
                          >
                            Cancel
                          </Button>
                        )}
                        {booking.status === "confirmed" && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-white/20 hover:bg-white/10 bg-transparent"
                          >
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Message
                          </Button>
                        )}
                        {booking.status === "completed" && !booking.review && (
                          <Button size="sm" className="bg-primary text-black hover:bg-primary/90">
                            Leave Review
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-primary text-primary hover:bg-primary hover:text-black bg-transparent"
                          asChild
                        >
                          <Link
                            href={`/dashboard/photographer/${booking.photographer.name.toLowerCase().replace(" ", "-")}`}
                          >
                            View Profile
                          </Link>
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
