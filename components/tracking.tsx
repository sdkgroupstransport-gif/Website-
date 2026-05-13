"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Search, Package, Truck, MapPin, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const trackingSteps = [
  {
    icon: Package,
    title: "Order Placed",
    location: "Chennai, Tamil Nadu",
    time: "Dec 10, 2025 - 9:00 AM",
    status: "completed",
  },
  {
    icon: Truck,
    title: "Picked Up",
    location: "Chennai Hub",
    time: "Dec 10, 2025 - 11:30 AM",
    status: "completed",
  },
  {
    icon: MapPin,
    title: "In Transit",
    location: "Bangalore Highway",
    time: "Dec 10, 2025 - 4:00 PM",
    status: "current",
  },
  {
    icon: CheckCircle,
    title: "Delivered",
    location: "Bangalore, Karnataka",
    time: "Expected: Dec 11, 2025",
    status: "pending",
  },
]

export function Tracking() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [trackingId, setTrackingId] = useState("")
  const [showTracking, setShowTracking] = useState(false)

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault()
    if (trackingId) {
      setShowTracking(true)
    }
  }

  return (
    <section id="tracking" className="py-20 lg:py-32 bg-secondary/20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(234, 88, 12, 0.1) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            Live Tracking
          </span>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-6 text-balance">
            Track Your{" "}
            <span className="text-primary">Shipment</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Enter your tracking ID to get real-time updates on your shipment status.
          </p>
        </motion.div>

        {/* Tracking Input */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <form onSubmit={handleTrack} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="Enter Tracking ID (e.g., SVR123456)"
                className="pl-12 h-14 bg-card border-border text-lg"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              Track Now
            </Button>
          </form>
        </motion.div>

        {/* Tracking Timeline */}
        {showTracking && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-card border border-border rounded-2xl p-6 lg:p-8">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-border">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Tracking ID</p>
                  <p className="text-xl font-semibold text-foreground">{trackingId || "SVR123456"}</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 rounded-full">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-green-500">In Transit</span>
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-0">
                {trackingSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="relative flex gap-4"
                  >
                    {/* Line */}
                    {index < trackingSteps.length - 1 && (
                      <div
                        className={`absolute left-[23px] top-12 w-0.5 h-full ${
                          step.status === "completed"
                            ? "bg-green-500"
                            : step.status === "current"
                            ? "bg-gradient-to-b from-green-500 to-border"
                            : "bg-border"
                        }`}
                      />
                    )}

                    {/* Icon */}
                    <div
                      className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                        step.status === "completed"
                          ? "bg-green-500"
                          : step.status === "current"
                          ? "bg-primary animate-pulse-glow"
                          : "bg-secondary border-2 border-border"
                      }`}
                    >
                      <step.icon
                        className={`w-5 h-5 ${
                          step.status === "pending" ? "text-muted-foreground" : "text-white"
                        }`}
                      />
                    </div>

                    {/* Content */}
                    <div className="pb-8 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4
                          className={`font-semibold ${
                            step.status === "pending" ? "text-muted-foreground" : "text-foreground"
                          }`}
                        >
                          {step.title}
                        </h4>
                        {step.status === "current" && (
                          <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{step.location}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{step.time}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
