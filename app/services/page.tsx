"use client"

import { motion } from "framer-motion"
import { Palette, Users, Clock, Truck, Award, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const services = [
  {
    icon: Palette,
    title: "Custom Design Services",
    description: "Professional graphic designers create unique, tailored designs that perfectly capture your vision and brand identity.",
    features: [
      "Professional graphic design consultation",
      "Unlimited design revisions",
      "Brand identity development",
      "Logo and artwork creation",
      "Vector file delivery"
    ],
    price: "Starting at $99",
    popular: false
  },
  {
    icon: Users,
    title: "Bulk Order Printing",
    description: "Special pricing and dedicated support for large volume orders. Perfect for events, teams, and organizations.",
    features: [
      "Volume discounts (10% off 50+ items)",
      "Dedicated account manager",
      "Priority production scheduling",
      "Quality assurance testing",
      "Flexible payment terms"
    ],
    price: "Custom Pricing",
    popular: true
  },
  {
    icon: Clock,
    title: "Rush Order Service",
    description: "Need your t-shirts fast? Our rush service delivers high-quality results in record time without compromising quality.",
    features: [
      "24-48 hour turnaround available",
      "Same-day design approval",
      "Express shipping included",
      "Quality guarantee maintained",
      "Real-time order tracking"
    ],
    price: "Starting at $39.99",
    popular: false
  },
  {
    icon: Award,
    title: "Premium Materials",
    description: "Choose from our selection of premium fabrics and printing techniques for the ultimate in quality and durability.",
    features: [
      "Organic cotton options",
      "Moisture-wicking performance fabrics",
      "Eco-friendly water-based inks",
      "Vintage distressed finishes",
      "Specialty printing techniques"
    ],
    price: "Starting at $34.99",
    popular: false
  }
]

const printingMethods = [
  {
    name: "Screen Printing",
    description: "Perfect for large quantities and vibrant colors",
    bestFor: "Bulk orders, simple designs, vibrant colors",
    durability: "Excellent",
    costEffective: "High volume"
  },
  {
    name: "Digital Printing (DTG)",
    description: "Ideal for detailed designs and photo-quality prints",
    bestFor: "Complex designs, photo prints, small quantities",
    durability: "Very Good",
    costEffective: "Small to medium volume"
  },
  {
    name: "Heat Transfer Vinyl",
    description: "Great for text, numbers, and simple graphics",
    bestFor: "Names, numbers, simple graphics",
    durability: "Good",
    costEffective: "Any volume"
  },
  {
    name: "Embroidery",
    description: "Premium option for a professional, textured finish",
    bestFor: "Logos, professional wear, premium look",
    durability: "Excellent",
    costEffective: "Small to medium volume"
  }
]

const process = [
  {
    step: 1,
    title: "Consultation & Quote",
    description: "Tell us about your project and we'll provide a detailed quote and timeline."
  },
  {
    step: 2,
    title: "Design Creation",
    description: "Our designers create your custom artwork with unlimited revisions until perfect."
  },
  {
    step: 3,
    title: "Production",
    description: "We print your t-shirts using the highest quality materials and techniques."
  },
  {
    step: 4,
    title: "Quality Check & Delivery",
    description: "Every item is quality checked before being shipped directly to you."
  }
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 hero-pattern py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="secondary" className="mb-4">Our Services</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Premium</span> T-Shirt Services
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              From custom designs to bulk printing, we offer comprehensive t-shirt services that deliver 
              exceptional quality and value for individuals, businesses, and organizations.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">Get Free Quote</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Complete T-Shirt Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Whether you need a single custom design or thousands of t-shirts, we have the right service for your needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {service.popular && (
                  <Badge className="absolute -top-3 left-6 z-10">Most Popular</Badge>
                )}
                <Card className={`h-full ${service.popular ? 'ring-2 ring-primary' : ''}`}>
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <service.icon className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{service.title}</CardTitle>
                        <div className="text-2xl font-bold text-primary mt-2">{service.price}</div>
                      </div>
                    </div>
                    <CardDescription className="text-base pt-4">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full" 
                      variant={service.popular ? "default" : "outline"}
                      asChild
                    >
                      <Link href="/contact">
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Printing Methods */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4">Printing Methods</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Choose the Right Printing Method
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We offer multiple printing techniques to ensure your design looks perfect and lasts long.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {printingMethods.map((method, index) => (
              <motion.div
                key={method.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{method.name}</CardTitle>
                    <CardDescription>{method.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Best For:</div>
                      <div className="text-sm">{method.bestFor}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Durability:</div>
                      <div className="text-sm">{method.durability}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Cost Effective:</div>
                      <div className="text-sm">{method.costEffective}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4">Our Process</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Simple, Transparent Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From initial consultation to final delivery, we make the entire process smooth and transparent.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center relative"
                >
                  <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-6 left-full w-full">
                      <ArrowRight className="h-6 w-6 text-muted-foreground mx-auto" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Badge variant="secondary" className="mb-4">Why Choose Us</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Quality You Can Trust
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Premium Materials</h3>
                    <p className="text-muted-foreground text-sm">
                      We use only the highest quality fabrics and inks to ensure your t-shirts look great and last long.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Fast Turnaround</h3>
                    <p className="text-muted-foreground text-sm">
                      Most orders are completed within 3-5 business days, with rush options available when needed.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <Truck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Free Shipping</h3>
                    <p className="text-muted-foreground text-sm">
                      Enjoy free shipping on all orders over $50, delivered safely to your door.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Satisfaction Guarantee</h3>
                    <p className="text-muted-foreground text-sm">
                      We stand behind our work with a 100% satisfaction guarantee on every order.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-primary">99%</div>
                    <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-primary">3-5</div>
                    <div className="text-sm text-muted-foreground">Days Turnaround</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-primary">50K+</div>
                    <div className="text-sm text-muted-foreground">T-Shirts Printed</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-primary">24/7</div>
                    <div className="text-sm text-muted-foreground">Customer Support</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Contact us today for a free consultation and quote. Let's bring your vision to life!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">Get Free Quote</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white hover:text-primary">
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
