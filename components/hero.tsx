"use client"

import { motion } from "framer-motion"
import { ArrowRight, MapPin, Package, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30" />
      
      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Animated Glow Lines */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-0 w-96 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"
        />
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute top-1/2 left-0 w-96 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent opacity-40"
        />
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: 4 }}
          className="absolute top-3/4 left-0 w-96 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"
        />
      </div>

      {/* Wireframe Truck Illustration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-auto opacity-30 hidden lg:block">
        <svg viewBox="0 0 800 400" className="w-full h-auto">
          <defs>
            <linearGradient id="truckGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="rgb(234, 88, 12)" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          {/* Truck body wireframe */}
          <motion.g
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Container */}
            <rect x="100" y="100" width="350" height="180" fill="none" stroke="url(#truckGradient)" strokeWidth="2" />
            <line x1="100" y1="100" x2="150" y2="60" stroke="url(#truckGradient)" strokeWidth="1.5" />
            <line x1="450" y1="100" x2="500" y2="60" stroke="url(#truckGradient)" strokeWidth="1.5" />
            <line x1="150" y1="60" x2="500" y2="60" stroke="url(#truckGradient)" strokeWidth="1.5" />
            <line x1="150" y1="60" x2="150" y2="100" stroke="url(#truckGradient)" strokeWidth="1.5" strokeDasharray="5,5" />
            <line x1="500" y1="60" x2="500" y2="100" stroke="url(#truckGradient)" strokeWidth="1.5" strokeDasharray="5,5" />
            
            {/* Grid lines on container */}
            <line x1="175" y1="100" x2="175" y2="280" stroke="url(#truckGradient)" strokeWidth="0.5" strokeDasharray="3,3" />
            <line x1="250" y1="100" x2="250" y2="280" stroke="url(#truckGradient)" strokeWidth="0.5" strokeDasharray="3,3" />
            <line x1="325" y1="100" x2="325" y2="280" stroke="url(#truckGradient)" strokeWidth="0.5" strokeDasharray="3,3" />
            <line x1="400" y1="100" x2="400" y2="280" stroke="url(#truckGradient)" strokeWidth="0.5" strokeDasharray="3,3" />
            <line x1="100" y1="145" x2="450" y2="145" stroke="url(#truckGradient)" strokeWidth="0.5" strokeDasharray="3,3" />
            <line x1="100" y1="190" x2="450" y2="190" stroke="url(#truckGradient)" strokeWidth="0.5" strokeDasharray="3,3" />
            <line x1="100" y1="235" x2="450" y2="235" stroke="url(#truckGradient)" strokeWidth="0.5" strokeDasharray="3,3" />
            
            {/* Cabin */}
            <rect x="450" y="150" width="120" height="130" fill="none" stroke="url(#truckGradient)" strokeWidth="2" />
            <line x1="450" y1="150" x2="520" y2="100" stroke="url(#truckGradient)" strokeWidth="1.5" />
            <line x1="570" y1="150" x2="600" y2="120" stroke="url(#truckGradient)" strokeWidth="1.5" />
            <line x1="520" y1="100" x2="600" y2="120" stroke="url(#truckGradient)" strokeWidth="1.5" />
            
            {/* Windshield */}
            <rect x="465" y="160" width="90" height="60" fill="none" stroke="rgb(234, 88, 12)" strokeWidth="1" />
            
            {/* Wheels */}
            <circle cx="180" cy="300" r="30" fill="none" stroke="url(#truckGradient)" strokeWidth="2" />
            <circle cx="180" cy="300" r="15" fill="none" stroke="url(#truckGradient)" strokeWidth="1" />
            <circle cx="380" cy="300" r="30" fill="none" stroke="url(#truckGradient)" strokeWidth="2" />
            <circle cx="380" cy="300" r="15" fill="none" stroke="url(#truckGradient)" strokeWidth="1" />
            <circle cx="530" cy="300" r="30" fill="none" stroke="url(#truckGradient)" strokeWidth="2" />
            <circle cx="530" cy="300" r="15" fill="none" stroke="url(#truckGradient)" strokeWidth="1" />
          </motion.g>
          
          {/* Animated road lines */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <motion.line
              x1="50"
              y1="340"
              x2="700"
              y2="340"
              stroke="rgb(234, 88, 12)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 1 }}
            />
            <motion.line
              x1="50"
              y1="355"
              x2="700"
              y2="355"
              stroke="rgb(59, 130, 246)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 1.5 }}
            />
          </motion.g>

          {/* Info points */}
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 2 }}
          >
            <circle cx="275" cy="190" r="8" fill="rgb(234, 88, 12)" opacity="0.8" />
            <text x="290" y="185" fill="white" fontSize="12" fontFamily="sans-serif">Shipment</text>
            <text x="290" y="200" fill="white" fontSize="12" fontFamily="sans-serif">Efficiency</text>
            
            <circle cx="510" cy="235" r="8" fill="rgb(59, 130, 246)" opacity="0.8" />
            <text x="525" y="230" fill="white" fontSize="12" fontFamily="sans-serif">Vehicle &</text>
            <text x="525" y="245" fill="white" fontSize="12" fontFamily="sans-serif">Route</text>
          </motion.g>
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 border border-border rounded-full mb-6"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">Trusted by 500+ businesses across India</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
          >
            <span className="text-primary">Fast, Safe</span>
            <br />
            <span className="text-foreground">& Reliable</span>
            <br />
            <span className="text-foreground">Transport</span>{" "}
            <span className="text-accent">Solutions</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-xl"
          >
            Connecting Businesses Across India with Trusted Logistics Services. 
            Real-time tracking, verified drivers, and guaranteed delivery.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 text-base font-semibold group"
            >
              <Link href="#booking">
                Book Load
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border hover:bg-secondary px-8 h-12 text-base font-semibold"
            >
              <Link href="#contact">Contact Now</Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6"
          >
            {[
              { icon: Truck, value: "500+", label: "Vehicles" },
              { icon: Package, value: "10K+", label: "Deliveries" },
              { icon: MapPin, value: "25+", label: "Cities" },
              { icon: MapPin, value: "99%", label: "On-Time" },
            ].map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-card/50 border border-border rounded-lg backdrop-blur-sm"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-muted-foreground/50 rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-3 bg-primary rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
