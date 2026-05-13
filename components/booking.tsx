"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { MapPin, Package, Weight, Truck, Phone, Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const vehicleTypes = [
  "14ft Container",
  "17ft Container",
  "19ft Container",
  "20ft Open Truck",
  "32ft Container",
  "Trailer",
]

const materialTypes = [
  "General Goods",
  "Industrial Equipment",
  "Raw Materials",
  "Machinery",
  "Agricultural Products",
  "Construction Materials",
  "Electronics",
  "Other",
]

export function Booking() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    pickup: "",
    drop: "",
    material: "",
    weight: "",
    vehicle: "",
    phone: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="booking" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 80%, rgba(234, 88, 12, 0.15) 0%, transparent 40%),
                             radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.15) 0%, transparent 40%)`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Book Now
            </span>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-6 text-balance">
              Get an Instant{" "}
              <span className="text-primary">Quote</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Fill in your shipment details and get a competitive quote instantly. 
              Our team will contact you within 30 minutes to confirm your booking.
            </p>

            {/* Benefits */}
            <div className="space-y-4">
              {[
                "No hidden charges - transparent pricing",
                "Free pickup from your location",
                "Real-time tracking available",
                "Dedicated support executive",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 bg-green-500/10 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-card border border-border rounded-2xl p-6 lg:p-8 shadow-xl shadow-black/5">
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Book Your Load
              </h3>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    Booking Submitted!
                  </h4>
                  <p className="text-muted-foreground">
                    {"We'll contact you within 30 minutes."}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Pickup Location */}
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      name="pickup"
                      placeholder="Pickup Location"
                      value={formData.pickup}
                      onChange={handleChange}
                      className="pl-11 h-12 bg-secondary/50 border-border"
                      required
                    />
                  </div>

                  {/* Drop Location */}
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                    <Input
                      name="drop"
                      placeholder="Drop Location"
                      value={formData.drop}
                      onChange={handleChange}
                      className="pl-11 h-12 bg-secondary/50 border-border"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Material Type */}
                    <div className="relative">
                      <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none z-10" />
                      <select
                        name="material"
                        value={formData.material}
                        onChange={handleChange}
                        className="w-full h-12 pl-11 pr-4 bg-secondary/50 border border-border rounded-lg text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring"
                        required
                      >
                        <option value="">Material Type</option>
                        {materialTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Weight */}
                    <div className="relative">
                      <Weight className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        name="weight"
                        placeholder="Weight (tons)"
                        type="number"
                        value={formData.weight}
                        onChange={handleChange}
                        className="pl-11 h-12 bg-secondary/50 border-border"
                        required
                      />
                    </div>
                  </div>

                  {/* Vehicle Type */}
                  <div className="relative">
                    <Truck className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none z-10" />
                    <select
                      name="vehicle"
                      value={formData.vehicle}
                      onChange={handleChange}
                      className="w-full h-12 pl-11 pr-4 bg-secondary/50 border border-border rounded-lg text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    >
                      <option value="">Select Vehicle Type</option>
                      {vehicleTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Phone Number */}
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      name="phone"
                      placeholder="Phone Number"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="pl-11 h-12 bg-secondary/50 border-border"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Get Quote
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
