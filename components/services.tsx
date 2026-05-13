"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import {
  Truck,
  Package,
  Box,
  Warehouse,
  MapPin,
  Zap,
  Settings,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  {
    icon: Truck,
    title: "Full Load Transport",
    description: "Complete truck booking for large shipments. Ideal for full container loads across India.",
    color: "bg-orange-500/10 text-orange-500",
  },
  {
    icon: Package,
    title: "Part Load Service",
    description: "Share truck space and save costs. Perfect for smaller shipments and LTL freight.",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: Box,
    title: "20ft Open Truck",
    description: "Open body trucks for bulky goods, machinery, and construction materials transport.",
    color: "bg-green-500/10 text-green-500",
  },
  {
    icon: Truck,
    title: "14ft / 17ft / 19ft Vehicles",
    description: "Various vehicle sizes available for different cargo requirements and route needs.",
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    icon: Warehouse,
    title: "Industrial Goods Transport",
    description: "Specialized handling for industrial equipment, raw materials, and heavy machinery.",
    color: "bg-cyan-500/10 text-cyan-500",
  },
  {
    icon: MapPin,
    title: "TN to Karnataka Route",
    description: "Regular services between Tamil Nadu and Karnataka with multiple pickup points.",
    color: "bg-rose-500/10 text-rose-500",
  },
  {
    icon: Zap,
    title: "Express Delivery",
    description: "Time-critical shipments with priority handling and faster delivery times.",
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    icon: Settings,
    title: "Fleet Management",
    description: "End-to-end fleet solutions for businesses with dedicated vehicle management.",
    color: "bg-indigo-500/10 text-indigo-500",
  },
]

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="services" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            Our Services
          </span>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-6 text-balance">
            Comprehensive{" "}
            <span className="text-primary">Logistics Solutions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From full truck loads to express delivery, we offer a wide range of transport 
            services tailored to meet your business requirements.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div
                  className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
                >
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 group"
          >
            <Link href="#booking">
              Get a Quote
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
