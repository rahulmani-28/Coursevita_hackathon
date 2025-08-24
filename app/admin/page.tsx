"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Camera,
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Shield,
  BarChart3,
  UserCheck,
} from "lucide-react"
import Link from "next/link"

const stats = {
  totalUsers: 1247,
  totalPhotographers: 89,
  pendingPhotographers: 12,
  totalBookings: 456,
  monthlyRevenue: 45670,
  activeBookings: 23,
  completedBookings: 398,
  platformFee: 4567,
}

const recentActivity = [
  {
    id: 1,
    type: "photographer_application",
    user: "Michael Chen",
    action: "Applied to become photographer",
    time: "2 hours ago",
    status: "pending",
  },
  {
    id: 2,
    type: "booking_completed",
    user: "Emily & Michael",
    action: "Completed wedding photography session",
    time: "4 hours ago",
    status: "completed",
  },
  {
    id: 3,
    type: "user_registered",
    user: "Jessica Rodriguez",
    action: "Registered as new user",
    time: "6 hours ago",
    status: "active",
  },
  {
    id: 4,
    type: "photographer_approved",
    user: "David Kim",
    action: "Photographer application approved",
    time: "1 day ago",
    status: "approved",
  },
]

const pendingPhotographers = [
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
  },
]

const recentBookings = [
  {
    id: 1,
    client: "Emily & Michael",
    photographer: "Sarah Johnson",
    type: "Wedding Photography",
    date: "2024-02-15",
    amount: 1800,
    status: "confirmed",
    platformFee: 180,
  },
  {
    id: 2,
    client: "TechCorp Inc.",
    photographer: "Michael Chen",
    type: "Corporate Event",
    date: "2024-02-12",
    amount: 1200,
    status: "completed",
    platformFee: 120,
  },
  {
    id: 3,
    client: "Jessica Chen",
    photographer: "Emma Rodriguez",
    type: "Portrait Session",
    date: "2024-02-08",
    amount: 600,
    status: "completed",
    platformFee: 60,
  },
]

export default function AdminDashboard() {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "photographer_application":
        return <UserCheck className="h-4 w-4 text-yellow-400" />
      case "booking_completed":
        return <CheckCircle className="h-4 w-4 text-green-400" />
      case "user_registered":
        return <Users className="h-4 w-4 text-blue-400" />
      case "photographer_approved":
        return <CheckCircle className="h-4 w-4 text-green-400" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-400" />
    }
  }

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
              <Link href="/admin" className="text-primary font-medium">
                Dashboard
              </Link>
              <Link href="/admin/photographers" className="text-muted-foreground hover:text-white transition-colors">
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
          <h1 className="font-serif text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground text-lg">Manage your photography platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Users</p>
                  <p className="text-3xl font-bold text-primary">{stats.totalUsers}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-4 w-4 text-green-400" />
                <span className="text-green-400 text-sm">+15% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Photographers</p>
                  <p className="text-3xl font-bold text-primary">{stats.totalPhotographers}</p>
                </div>
                <Camera className="h-8 w-8 text-primary" />
              </div>
              <div className="flex items-center gap-1 mt-2">
                <AlertCircle className="h-4 w-4 text-yellow-400" />
                <span className="text-yellow-400 text-sm">{stats.pendingPhotographers} pending approval</span>
              </div>
            </CardContent>
          </Card>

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
                <CheckCircle className="h-4 w-4 text-green-400" />
                <span className="text-green-400 text-sm">{stats.activeBookings} active</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Monthly Revenue</p>
                  <p className="text-3xl font-bold text-primary">${stats.monthlyRevenue.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-4 w-4 text-green-400" />
                <span className="text-green-400 text-sm">+22% from last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Pending Photographer Approvals */}
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-serif text-2xl">Pending Approvals</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/admin/photographers">View All</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingPhotographers.slice(0, 3).map((photographer) => (
                <div key={photographer.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium">{photographer.name}</h4>
                      <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{photographer.specialization}</p>
                    <p className="text-sm text-muted-foreground">
                      {photographer.location} • {photographer.experience} • {photographer.portfolio} portfolio items
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-primary text-black hover:bg-primary/90">
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-red-500 text-red-400 hover:bg-red-500/10 bg-transparent"
                    >
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
                  <div className="flex-shrink-0">{getActivityIcon(activity.type)}</div>
                  <div className="flex-1">
                    <p className="font-medium">{activity.user}</p>
                    <p className="text-sm text-muted-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Recent Bookings */}
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="font-serif text-2xl">Recent Bookings</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/admin/bookings">View All</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 font-medium">Client</th>
                    <th className="text-left py-3 px-4 font-medium">Photographer</th>
                    <th className="text-left py-3 px-4 font-medium">Type</th>
                    <th className="text-left py-3 px-4 font-medium">Date</th>
                    <th className="text-left py-3 px-4 font-medium">Amount</th>
                    <th className="text-left py-3 px-4 font-medium">Platform Fee</th>
                    <th className="text-left py-3 px-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-white/5">
                      <td className="py-3 px-4">{booking.client}</td>
                      <td className="py-3 px-4">{booking.photographer}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{booking.type}</td>
                      <td className="py-3 px-4 text-sm">{new Date(booking.date).toLocaleDateString()}</td>
                      <td className="py-3 px-4 font-medium">${booking.amount}</td>
                      <td className="py-3 px-4 text-primary font-medium">${booking.platformFee}</td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="font-serif text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button asChild className="h-20 bg-primary text-black hover:bg-primary/90">
              <Link href="/admin/photographers" className="flex flex-col items-center gap-2">
                <UserCheck className="h-6 w-6" />
                <span>Review Applications</span>
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-20 border-primary text-primary hover:bg-primary hover:text-black bg-transparent"
            >
              <Link href="/admin/bookings" className="flex flex-col items-center gap-2">
                <Calendar className="h-6 w-6" />
                <span>Manage Bookings</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-20 border-white/20 hover:bg-white/10 bg-transparent">
              <Link href="/admin/users" className="flex flex-col items-center gap-2">
                <Users className="h-6 w-6" />
                <span>User Management</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-20 border-white/20 hover:bg-white/10 bg-transparent">
              <Link href="/admin/analytics" className="flex flex-col items-center gap-2">
                <BarChart3 className="h-6 w-6" />
                <span>View Analytics</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
