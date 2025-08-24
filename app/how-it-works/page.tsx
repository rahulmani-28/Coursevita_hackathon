"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Camera, Search, Calendar, Star, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function HowItWorksPage() {
  const steps = [
    {
      icon: Search,
      title: "Browse & Discover",
      description:
        "Search through our curated collection of professional photographers and videographers. Filter by location, style, and budget to find your perfect match.",
      details: ["View portfolios and reviews", "Compare pricing and packages", "Check availability instantly"],
    },
    {
      icon: Calendar,
      title: "Book Your Session",
      description:
        "Select your preferred date and time, choose your package, and book instantly. Our secure platform handles all the details.",
      details: ["Real-time availability", "Secure payment processing", "Instant confirmation"],
    },
    {
      icon: Camera,
      title: "Capture Memories",
      description:
        "Meet your photographer and enjoy your professional photo session. Our vetted professionals ensure exceptional quality.",
      details: ["Professional equipment", "Expert guidance", "High-quality results"],
    },
    {
      icon: Star,
      title: "Receive & Review",
      description:
        "Get your edited photos delivered digitally. Leave a review to help other clients and build our community.",
      details: ["Fast delivery", "Professional editing", "Digital gallery access"],
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10 bg-black/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <Camera className="h-8 w-8 text-primary" />
              <span className="font-serif text-xl font-bold">PhotoBook</span>
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/how-it-works" className="text-primary">
                How it Works
              </Link>
              <Link href="/pricing" className="hover:text-primary transition-colors">
                Pricing
              </Link>
              <Link href="/login">
                <Button variant="outline" className="border-white/20 hover:bg-white/10 bg-transparent">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            className="font-serif text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            How PhotoBook Works
          </motion.h1>
          <motion.p
            className="text-xl text-white/80 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Connect with professional photographers in just a few simple steps
          </motion.p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="flex flex-col lg:flex-row items-center gap-8"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className={`flex-1 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <Card className="glass-card border-white/10 p-8">
                    <CardContent className="p-0">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                          <step.icon className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm text-primary font-medium">Step {index + 1}</div>
                          <h3 className="font-serif text-2xl font-bold">{step.title}</h3>
                        </div>
                      </div>
                      <p className="text-white/80 mb-6 text-lg">{step.description}</p>
                      <ul className="space-y-3">
                        {step.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                            <span className="text-white/70">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
                <div className={`flex-1 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="relative">
                    <img
                      src={`/single-footprint-sand.png?height=400&width=600&query=step ${index + 1} ${step.title.toLowerCase()}`}
                      alt={step.title}
                      className="rounded-lg w-full h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-white/80 mb-8">
              Join thousands of satisfied clients who found their perfect photographer
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="bg-primary text-black hover:bg-primary/90 font-medium">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 bg-transparent">
                  Browse Photographers
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
