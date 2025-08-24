"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Camera, Star, MapPin, CalendarIcon, Clock, Award, Heart, ArrowLeft, Play, CheckCircle } from "lucide-react"
import Link from "next/link"

const photographer = {
  id: 1,
  name: "Sarah Johnson",
  specialization: "Wedding Photography",
  location: "New York, NY",
  rating: 4.9,
  reviews: 127,
  price: 299,
  bio: "With over 8 years of experience capturing life's most precious moments, I specialize in creating timeless wedding photography that tells your unique love story. My approach combines photojournalistic candids with elegant portraits, ensuring every emotion and detail is beautifully preserved.",
  experience: "8+ years",
  completedProjects: 250,
  responseTime: "Within 2 hours",
  tags: ["Wedding", "Portrait", "Event", "Engagement"],
  verified: true,
  portfolio: [
    {
      id: 1,
      type: "image",
      url: "/photographer-portfolio.png?height=400&width=600&query=wedding photography 1",
      title: "Central Park Wedding",
    },
    {
      id: 2,
      type: "image",
      url: "/photographer-portfolio.png?height=400&width=600&query=wedding photography 2",
      title: "Brooklyn Bridge Engagement",
    },
    {
      id: 3,
      type: "video",
      url: "/placeholder.mp4",
      thumbnail: "/photographer-portfolio.png?height=400&width=600&query=wedding video thumbnail",
      title: "Wedding Highlight Reel",
    },
    {
      id: 4,
      type: "image",
      url: "/photographer-portfolio.png?height=400&width=600&query=wedding photography 3",
      title: "Rooftop Ceremony",
    },
    {
      id: 5,
      type: "image",
      url: "/photographer-portfolio.png?height=400&width=600&query=wedding photography 4",
      title: "Reception Moments",
    },
    {
      id: 6,
      type: "image",
      url: "/photographer-portfolio.png?height=400&width=600&query=wedding photography 5",
      title: "Intimate Portrait Session",
    },
  ],
  reviews: [
    {
      id: 1,
      name: "Emily & Michael",
      rating: 5,
      date: "2 weeks ago",
      comment:
        "Sarah exceeded all our expectations! Her attention to detail and ability to capture candid moments was incredible. We couldn't be happier with our wedding photos.",
    },
    {
      id: 2,
      name: "Jessica Chen",
      rating: 5,
      date: "1 month ago",
      comment:
        "Professional, creative, and so easy to work with. Sarah made us feel comfortable throughout the entire shoot. The photos are absolutely stunning!",
    },
    {
      id: 3,
      name: "David & Amanda",
      rating: 5,
      date: "2 months ago",
      comment:
        "We hired Sarah for our engagement photos and she delivered beyond our wildest dreams. Can't wait to work with her again for our wedding!",
    },
  ],
}

export default function PhotographerProfile({ params }: { params: { id: string } }) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState("")
  const [bookingMessage, setBookingMessage] = useState("")
  const [isFavorite, setIsFavorite] = useState(false)
  const [selectedPortfolioItem, setSelectedPortfolioItem] = useState<any>(null)

  const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
  ]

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
            <div className="flex items-center gap-4">
              <Button variant="ghost" asChild>
                <Link href="/dashboard" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Browse
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Photographer Header */}
        <div className="glass-card p-8 rounded-xl mb-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/3">
              <div className="relative">
                <img
                  src="/photographer-portfolio.png?height=400&width=400&query=professional photographer headshot"
                  alt={photographer.name}
                  className="w-full aspect-square object-cover rounded-xl"
                />
                {photographer.verified && (
                  <Badge className="absolute top-4 left-4 bg-primary text-black">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-colors"
                >
                  <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-white"}`} />
                </button>
              </div>
            </div>

            <div className="lg:w-2/3">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className={`h-5 w-5 ${
                        j < Math.floor(photographer.rating) ? "fill-primary text-primary" : "text-gray-600"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-medium">{photographer.rating}</span>
                <span className="text-muted-foreground">({photographer.reviews} reviews)</span>
              </div>

              <h1 className="font-serif text-4xl font-bold mb-2">{photographer.name}</h1>
              <p className="text-primary text-xl font-medium mb-4">{photographer.specialization}</p>

              <div className="flex items-center gap-6 text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span>{photographer.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span>{photographer.responseTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  <span>{photographer.experience}</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">{photographer.bio}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {photographer.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-white/10 text-white">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <div className="text-3xl font-bold text-primary">${photographer.price}/hr</div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="lg" className="bg-primary text-black hover:bg-primary/90">
                      <CalendarIcon className="h-5 w-5 mr-2" />
                      Book Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="glass-card border-white/20 text-white max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="font-serif text-2xl">Book {photographer.name}</DialogTitle>
                    </DialogHeader>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label className="text-base font-medium mb-3 block">Select Date</Label>
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          className="rounded-md border border-white/20 bg-white/5"
                        />
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-base font-medium mb-3 block">Select Time</Label>
                          <div className="grid grid-cols-2 gap-2">
                            {timeSlots.map((time) => (
                              <Button
                                key={time}
                                variant={selectedTime === time ? "default" : "outline"}
                                size="sm"
                                onClick={() => setSelectedTime(time)}
                                className={
                                  selectedTime === time ? "bg-primary text-black" : "border-white/20 hover:bg-white/10"
                                }
                              >
                                {time}
                              </Button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="message" className="text-base font-medium mb-3 block">
                            Message (Optional)
                          </Label>
                          <Textarea
                            id="message"
                            placeholder="Tell the photographer about your project..."
                            value={bookingMessage}
                            onChange={(e) => setBookingMessage(e.target.value)}
                            className="bg-white/5 border-white/20 focus:border-primary"
                          />
                        </div>
                        <div className="pt-4">
                          <div className="flex justify-between items-center mb-4">
                            <span>Session Fee:</span>
                            <span className="font-bold">${photographer.price}</span>
                          </div>
                          <Button className="w-full bg-primary text-black hover:bg-primary/90">Confirm Booking</Button>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="glass-card text-center p-6">
            <div className="text-3xl font-bold text-primary mb-2">{photographer.completedProjects}+</div>
            <div className="text-muted-foreground">Projects Completed</div>
          </Card>
          <Card className="glass-card text-center p-6">
            <div className="text-3xl font-bold text-primary mb-2">{photographer.rating}</div>
            <div className="text-muted-foreground">Average Rating</div>
          </Card>
          <Card className="glass-card text-center p-6">
            <div className="text-3xl font-bold text-primary mb-2">{photographer.responseTime}</div>
            <div className="text-muted-foreground">Response Time</div>
          </Card>
        </div>

        {/* Portfolio */}
        <div className="mb-8">
          <h2 className="font-serif text-3xl font-bold mb-6">Portfolio</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photographer.portfolio.map((item) => (
              <Card
                key={item.id}
                className="glass-card p-0 overflow-hidden group cursor-pointer hover:scale-105 transition-all duration-300"
                onClick={() => setSelectedPortfolioItem(item)}
              >
                <div className="relative">
                  <img
                    src={item.type === "video" ? item.thumbnail : item.url}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {item.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-black/50 backdrop-blur-sm rounded-full p-4">
                        <Play className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-medium text-white">{item.title}</h3>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div>
          <h2 className="font-serif text-3xl font-bold mb-6">Reviews</h2>
          <div className="space-y-6">
            {photographer.reviews.map((review) => (
              <Card key={review.id} className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold">{review.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, j) => (
                          <Star
                            key={j}
                            className={`h-4 w-4 ${j < review.rating ? "fill-primary text-primary" : "text-gray-600"}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">{review.date}</span>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio Modal */}
      {selectedPortfolioItem && (
        <Dialog open={!!selectedPortfolioItem} onOpenChange={() => setSelectedPortfolioItem(null)}>
          <DialogContent className="glass-card border-white/20 text-white max-w-4xl">
            <DialogHeader>
              <DialogTitle className="font-serif text-xl">{selectedPortfolioItem.title}</DialogTitle>
            </DialogHeader>
            <div className="aspect-video">
              {selectedPortfolioItem.type === "video" ? (
                <video src={selectedPortfolioItem.url} controls className="w-full h-full object-cover rounded-lg" />
              ) : (
                <img
                  src={selectedPortfolioItem.url || "/placeholder.svg"}
                  alt={selectedPortfolioItem.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
