"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Camera, Upload, X, Plus } from "lucide-react"
import Link from "next/link"

export default function PhotographerProfile() {
  const [profile, setProfile] = useState({
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    location: "New York, NY",
    specialization: "Wedding Photography",
    bio: "With over 8 years of experience capturing life's most precious moments, I specialize in creating timeless wedding photography that tells your unique love story. My approach combines photojournalistic candids with elegant portraits, ensuring every emotion and detail is beautifully preserved.",
    experience: "8+ years",
    hourlyRate: 299,
    responseTime: "Within 2 hours",
    tags: ["Wedding", "Portrait", "Event", "Engagement"],
    equipment: ["Canon EOS R5", "Sony A7R IV", "Professional Lighting Kit", "Drone"],
    languages: ["English", "Spanish"],
    travelRadius: "50 miles",
  })

  const [newTag, setNewTag] = useState("")
  const [newEquipment, setNewEquipment] = useState("")

  const addTag = () => {
    if (newTag.trim() && !profile.tags.includes(newTag.trim())) {
      setProfile({ ...profile, tags: [...profile.tags, newTag.trim()] })
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setProfile({ ...profile, tags: profile.tags.filter((tag) => tag !== tagToRemove) })
  }

  const addEquipment = () => {
    if (newEquipment.trim() && !profile.equipment.includes(newEquipment.trim())) {
      setProfile({ ...profile, equipment: [...profile.equipment, newEquipment.trim()] })
      setNewEquipment("")
    }
  }

  const removeEquipment = (equipmentToRemove: string) => {
    setProfile({ ...profile, equipment: profile.equipment.filter((item) => item !== equipmentToRemove) })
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
              <Link href="/photographer/profile" className="text-primary font-medium">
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold mb-2">Profile Settings</h1>
          <p className="text-muted-foreground text-lg">Manage your professional profile and preferences</p>
        </div>

        <div className="space-y-8">
          {/* Profile Photo */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Profile Photo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
                <div className="relative">
                  <img
                    src="/photographer-portfolio.png?height=120&width=120&query=professional photographer headshot"
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover"
                  />
                  <Button
                    size="sm"
                    className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 bg-primary text-black hover:bg-primary/90"
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>
                <div>
                  <h3 className="font-medium mb-1">Update your profile photo</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    A professional headshot helps clients connect with you
                  </p>
                  <Button variant="outline" className="border-white/20 hover:bg-white/10 bg-transparent">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload New Photo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Basic Information */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={profile.firstName}
                    onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                    className="bg-white/5 border-white/20 focus:border-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={profile.lastName}
                    onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                    className="bg-white/5 border-white/20 focus:border-primary"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="bg-white/5 border-white/20 focus:border-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="bg-white/5 border-white/20 focus:border-primary"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={profile.location}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    className="bg-white/5 border-white/20 focus:border-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="specialization">Specialization</Label>
                  <Input
                    id="specialization"
                    value={profile.specialization}
                    onChange={(e) => setProfile({ ...profile, specialization: e.target.value })}
                    className="bg-white/5 border-white/20 focus:border-primary"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Details */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Professional Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className="bg-white/5 border-white/20 focus:border-primary min-h-[120px]"
                  placeholder="Tell clients about your experience and photography style..."
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="experience">Experience</Label>
                  <Input
                    id="experience"
                    value={profile.experience}
                    onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                    className="bg-white/5 border-white/20 focus:border-primary"
                    placeholder="e.g., 5+ years"
                  />
                </div>
                <div>
                  <Label htmlFor="hourlyRate">Hourly Rate ($)</Label>
                  <Input
                    id="hourlyRate"
                    type="number"
                    value={profile.hourlyRate}
                    onChange={(e) => setProfile({ ...profile, hourlyRate: Number.parseInt(e.target.value) })}
                    className="bg-white/5 border-white/20 focus:border-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="travelRadius">Travel Radius</Label>
                  <Input
                    id="travelRadius"
                    value={profile.travelRadius}
                    onChange={(e) => setProfile({ ...profile, travelRadius: e.target.value })}
                    className="bg-white/5 border-white/20 focus:border-primary"
                    placeholder="e.g., 50 miles"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Specializations */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Specializations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {profile.tags.map((tag) => (
                  <Badge key={tag} className="bg-primary/20 text-primary border-primary/30 pr-1">
                    {tag}
                    <button onClick={() => removeTag(tag)} className="ml-2 hover:text-red-400">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add specialization..."
                  className="bg-white/5 border-white/20 focus:border-primary"
                  onKeyPress={(e) => e.key === "Enter" && addTag()}
                />
                <Button onClick={addTag} className="bg-primary text-black hover:bg-primary/90">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Equipment */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Equipment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {profile.equipment.map((item) => (
                  <Badge key={item} className="bg-white/10 text-white pr-1">
                    {item}
                    <button onClick={() => removeEquipment(item)} className="ml-2 hover:text-red-400">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  value={newEquipment}
                  onChange={(e) => setNewEquipment(e.target.value)}
                  placeholder="Add equipment..."
                  className="bg-white/5 border-white/20 focus:border-primary"
                  onKeyPress={(e) => e.key === "Enter" && addEquipment()}
                />
                <Button onClick={addEquipment} className="bg-primary text-black hover:bg-primary/90">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button size="lg" className="bg-primary text-black hover:bg-primary/90">
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
