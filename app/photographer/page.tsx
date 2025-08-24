"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Camera, Calendar, DollarSign, Star, TrendingUp, Users, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"

const stats = {
  totalBookings: 47,
  pendingBookings: 3,
  completedBookings: 42,
  totalEarnings: 12450,
  monthlyEarnings: 2890,
  averageRating: 4.9,
  totalReviews: 38,
  responseRate: 98,
}

const recentBookings = [
  {
    id: 1,
    client: "Emily & Michael",
    type: "Wedding Photography",
    date: "2024-02-15",
    time: "2:00 PM",
    status: "pending",
    price: 1200,
    location: "Central Park, NYC",
  },
  {
    id: 2,
    client: "TechCorp Inc.",
    type: "Corporate Event",
    date: "2024-02-12",
    time: "10:00 AM",
    status: "confirmed",
    price: 800,
    location: "Downtown Office",
  },
  {
    id: 3,
    client: "Jessica Chen",
    type: "Portrait Session",
    date: "2024-02-10",
    time: "3:00 PM",
    status: "completed",
    price: 350,
    location: "Brooklyn Studio",
  },
]

const recentReviews = [
  {
    id: 1,
    client: "David & Amanda",
    rating: 5,
    date: "2 days ago",
    comment:
      "Sarah exceeded all our expectations! Her attention to detail and ability to capture candid moments was incredible.",
  },
  {
    id: 2,
    client: "Marketing Team",
    rating: 5,
    date: "1 week ago",
    comment: "Professional, punctual, and delivered amazing headshots for our entire team. Highly recommend!",
  },
]

export default function PhotographerDashboard() {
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
              <Link href="/photographer" className="text-primary font-medium">
                Dashboard
              </Link>
              <Link href="/photographer/bookings" className="text-muted-foreground hover:text-white transition-colors">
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
          <h1 className="font-serif text-4xl font-bold mb-2">Welcome back, Sarah!</h1>
          <p className="text-muted-foreground text-lg">Here's what's happening with your photography business</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Bookings</p>
                  <p className="text-3xl font-bold text-primary">{stats.totalBookings}</p>
                </div>
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-4 w-4 text-green-400" />
                <span className="text-green-400 text-sm">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Monthly Earnings</p>
                  <p className="text-3xl font-bold text-primary">${stats.monthlyEarnings}</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-4 w-4 text-green-400" />
                <span className="text-green-400 text-sm">+8% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Average Rating</p>
                  <p className="text-3xl font-bold text-primary">{stats.averageRating}</p>
                </div>
                <Star className="h-8 w-8 text-primary" />
              </div>
              <div className="flex items-center gap-1 mt-2">
                <span className="text-muted-foreground text-sm">{stats.totalReviews} reviews</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Response Rate</p>
                  <p className="text-3xl font-bold text-primary">{stats.responseRate}%</p>
                </div>
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <div className="flex items-center gap-1 mt-2">
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-green-400 text-sm">Excellent</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Bookings */}
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-serif text-2xl">Recent Bookings</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/photographer/bookings">View All</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentBookings.map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium">{booking.client}</h4>
                      <Badge
                        className={
                          booking.status === "pending"
                            ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                            : booking.status === "confirmed"
                              ? "bg-green-500/20 text-green-400 border-green-500/30"
                              : "bg-blue-500/20 text-blue-400 border-blue-500/30"
                        }
                      >
                        {booking.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{booking.type}</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.date} at {booking.time}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">${booking.price}</p>
                    {booking.status === "pending" && (
                      <div className="flex gap-2 mt-2">
                        <Button size="sm" className="bg-primary text-black hover:bg-primary/90">
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-red-500 text-red-400 hover:bg-red-500/10 bg-transparent"
                        >
                          Decline
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Reviews */}
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-serif text-2xl">Recent Reviews</CardTitle>
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentReviews.map((review) => (
                <div key={review.id} className="p-4 bg-white/5 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{review.client}</h4>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          className={`h-4 w-4 ${j < review.rating ? "fill-primary text-primary" : "text-gray-600"}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{review.comment}</p>
                  <p className="text-xs text-muted-foreground">{review.date}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="font-serif text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button asChild className="h-20 bg-primary text-black hover:bg-primary/90">
              <Link href="/photographer/profile" className="flex flex-col items-center gap-2">
                <Users className="h-6 w-6" />
                <span>Update Profile</span>
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-20 border-primary text-primary hover:bg-primary hover:text-black bg-transparent"
            >
              <Link href="/photographer/portfolio" className="flex flex-col items-center gap-2">
                <Camera className="h-6 w-6" />
                <span>Manage Portfolio</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-20 border-white/20 hover:bg-white/10 bg-transparent">
              <Link href="/photographer/bookings" className="flex flex-col items-center gap-2">
                <Calendar className="h-6 w-6" />
                <span>View Bookings</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
