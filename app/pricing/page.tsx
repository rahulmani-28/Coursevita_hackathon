"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Camera, Check, Star, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function PricingPage() {
  const plans = [
    {
      name: "Basic",
      price: "Free",
      description: "Perfect for occasional bookings",
      features: [
        "Browse photographer profiles",
        "View portfolios and reviews",
        "Basic search and filters",
        "Direct messaging",
        "Booking management",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Premium",
      price: "$9.99",
      period: "/month",
      description: "Best for frequent bookings",
      features: [
        "Everything in Basic",
        "Priority customer support",
        "Advanced search filters",
        "Favorite photographers list",
        "Booking history & analytics",
        "Early access to new photographers",
        "Exclusive discounts",
      ],
      cta: "Start Premium",
      popular: true,
    },
    {
      name: "Professional",
      price: "$19.99",
      period: "/month",
      description: "For businesses and agencies",
      features: [
        "Everything in Premium",
        "Team collaboration tools",
        "Bulk booking discounts",
        "Dedicated account manager",
        "Custom contracts & invoicing",
        "Priority booking slots",
        "White-label options",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ]

  const photographerPricing = [
    {
      category: "Commission Structure",
      items: [
        { service: "Standard Bookings", fee: "15% platform fee" },
        { service: "Premium Listings", fee: "$29/month + 10% fee" },
        { service: "Featured Placement", fee: "$49/month + 12% fee" },
      ],
    },
    {
      category: "Additional Services",
      items: [
        { service: "Portfolio Review", fee: "$99 one-time" },
        { service: "Marketing Boost", fee: "$19/month" },
        { service: "Analytics Dashboard", fee: "$9/month" },
      ],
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
              <Link href="/how-it-works" className="hover:text-primary transition-colors">
                How it Works
              </Link>
              <Link href="/pricing" className="text-primary">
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
            Simple, Transparent Pricing
          </motion.h1>
          <motion.p
            className="text-xl text-white/80 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Choose the perfect plan for your photography needs
          </motion.p>
        </div>
      </section>

      {/* Client Pricing */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl font-bold mb-4">For Clients</h2>
            <p className="text-white/80 text-lg">Find and book the perfect photographer</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`glass-card border-white/10 relative h-full ${plan.popular ? "border-primary/50" : ""}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="bg-primary text-black px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                        <Star className="h-4 w-4" />
                        Most Popular
                      </div>
                    </div>
                  )}
                  <CardHeader className="text-center pb-8">
                    <CardTitle className="font-serif text-2xl mb-2">{plan.name}</CardTitle>
                    <div className="mb-4">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.period && <span className="text-white/60">{plan.period}</span>}
                    </div>
                    <p className="text-white/70">{plan.description}</p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3">
                          <Check className="h-5 w-5 text-primary flex-shrink-0" />
                          <span className="text-white/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full ${plan.popular ? "bg-primary text-black hover:bg-primary/90" : "border-white/20 hover:bg-white/10"}`}
                      variant={plan.popular ? "default" : "outline"}
                    >
                      {plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photographer Pricing */}
      <section className="py-20 px-4 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl font-bold mb-4">For Photographers</h2>
            <p className="text-white/80 text-lg">Grow your business with our platform</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {photographerPricing.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card border-white/10 h-full">
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl">{category.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {category.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="flex justify-between items-center py-3 border-b border-white/10 last:border-b-0"
                        >
                          <span className="text-white/80">{item.service}</span>
                          <span className="font-medium text-primary">{item.fee}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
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
            <p className="text-xl text-white/80 mb-8">Join our community of photographers and clients today</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="bg-primary text-black hover:bg-primary/90 font-medium">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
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
