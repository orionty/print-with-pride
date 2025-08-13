"use client"

import { motion } from "framer-motion"
import { ArrowRight, CheckCircle, Star, Users, Clock, Award, Palette, Truck } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    icon: Palette,
    title: "Custom Designs",
    description: "Professional graphic designers create unique designs tailored to your vision and brand identity."
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "High-quality materials and printing techniques ensure your t-shirts look great and last long."
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Quick production times without compromising quality. Most orders ready in 3-5 business days."
  },
  {
    icon: Users,
    title: "Bulk Orders",
    description: "Special pricing for bulk orders. Perfect for events, teams, businesses, and organizations."
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Free shipping on orders over $50. Fast and reliable delivery nationwide."
  },
  {
    icon: CheckCircle,
    title: "100% Satisfaction",
    description: "We guarantee your satisfaction. Not happy? We'll make it right or refund your money."
  }
]

// Online images used in the hero collage
const heroImages = [
  {
    src: "https://picsum.photos/id/1041/1200/800",
    alt: "Designer working on custom t-shirt artwork"
  },
  {
    src: "https://picsum.photos/id/1033/1200/800",
    alt: "Screen printing press in action"
  },
  {
    src: "https://picsum.photos/id/1059/1200/800",
    alt: "Stack of colorful printed t-shirts"
  },
  {
    src: "https://picsum.photos/id/1027/1200/800",
    alt: "Team wearing branded shirts"
  }
]

const products = [
  {
    id: 1,
    name: "Custom Business T-Shirts",
    description: "Professional designs for corporate events and team building",
    price: 24.99,
      image: "https://picsum.photos/id/1011/800/600",
    category: "Business",
    rating: 4.9,
    reviews: 127
  },
  {
    id: 2,
    name: "Event & Conference Tees",
    description: "Memorable designs for special events and conferences",
    price: 22.99,
      image: "https://picsum.photos/id/1015/800/600",
    category: "Events",
    rating: 4.8,
    reviews: 89
  },
  {
    id: 3,
    name: "Sports Team Apparel",
    description: "Dynamic designs for sports teams and athletic organizations",
    price: 27.99,
      image: "https://picsum.photos/id/1020/800/600",
    category: "Sports",
    rating: 5.0,
    reviews: 203
  },
  {
    id: 4,
    name: "Creative Art Designs",
    description: "Artistic and creative designs for personal expression",
    price: 26.99,
      image: "https://picsum.photos/id/1035/800/600",
    category: "Art",
    rating: 4.7,
    reviews: 156
  }
]

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Event Coordinator",
    company: "TechCorp Inc.",
    content: "Print With Pride delivered exceptional quality t-shirts for our company retreat. The designs were exactly what we envisioned, and the team was incredibly professional throughout the entire process.",
    rating: 5,
      avatar: "https://i.pravatar.cc/120?img=15"
  },
  {
    name: "Mike Rodriguez",
    role: "Sports Director",
    company: "City Athletic League",
    content: "We've ordered team jerseys from Print With Pride multiple times. Their attention to detail and fast turnaround times make them our go-to choice for all our sporting events.",
    rating: 5,
      avatar: "https://i.pravatar.cc/120?img=32"
  },
  {
    name: "Emily Chen",
    role: "Marketing Manager",
    company: "StartupHub",
    content: "The quality of the t-shirts exceeded our expectations. The printing is vibrant and hasn't faded after multiple washes. Highly recommend for any business needs!",
    rating: 5,
      avatar: "https://i.pravatar.cc/120?img=47"
  }
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 hero-pattern">
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <Badge variant="secondary" className="text-sm">
                  ✨ Professional T-Shirt Designs
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Your Vision,{" "}
                  <span className="gradient-text">Our Execution</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Transform your ideas into stunning custom t-shirts with our professional design services. 
                  High-quality materials, expert craftsmanship, and unmatched customer service.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="text-lg px-8">
                  <Link href="/contact">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="text-lg px-8">
                  <Link href="/portfolio">View Portfolio</Link>
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">50K+</div>
                  <div className="text-sm text-muted-foreground">T-Shirts Printed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">4.9★</div>
                  <div className="text-sm text-muted-foreground">Customer Rating</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* background glow elements */}
              <div className="pointer-events-none absolute -top-10 -right-6 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
              <div className="pointer-events-none absolute bottom-0 -left-6 h-56 w-56 rounded-full bg-secondary/20 blur-3xl" />

              {/* Mobile/tablet: grid of images */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:hidden">
                {heroImages.map((img, index) => (
                  <motion.div
                    key={img.src}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl border bg-background shadow-sm"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </motion.div>
                ))}
              </div>

              {/* Desktop: layered collage */}
              <div className="relative hidden h-[420px] lg:block">
                <motion.div
                  initial={{ opacity: 0, y: 30, rotate: -4 }}
                  animate={{ opacity: 1, y: [0, -10, 0] }}
                  transition={{ duration: 0.8, delay: 0.1, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                  className="absolute left-0 top-6 h-64 w-80 overflow-hidden rounded-2xl border bg-background shadow-2xl"
                >
                  <Image src={heroImages[0].src} alt={heroImages[0].alt} fill className="object-cover" sizes="(min-width: 1024px) 20vw" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 40, rotate: 4 }}
                  animate={{ opacity: 1, y: [0, -14, 0] }}
                  transition={{ duration: 1.0, delay: 0.2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                  className="absolute right-0 top-0 h-60 w-80 overflow-hidden rounded-2xl border bg-background shadow-2xl"
                >
                  <Image src={heroImages[1].src} alt={heroImages[1].alt} fill className="object-cover" sizes="(min-width: 1024px) 20vw" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30, rotate: 2 }}
                  animate={{ opacity: 1, y: [0, -12, 0] }}
                  transition={{ duration: 0.9, delay: 0.25, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                  className="absolute left-10 bottom-0 h-56 w-72 overflow-hidden rounded-2xl border bg-background shadow-2xl"
                >
                  <Image src={heroImages[2].src} alt={heroImages[2].alt} fill className="object-cover" sizes="(min-width: 1024px) 18vw" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30, rotate: -2 }}
                  animate={{ opacity: 1, y: [0, -16, 0] }}
                  transition={{ duration: 1.2, delay: 0.35, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                  className="absolute right-8 bottom-4 h-56 w-72 overflow-hidden rounded-2xl border bg-background shadow-2xl"
                >
                  <Image src={heroImages[3].src} alt={heroImages[3].alt} fill className="object-cover" sizes="(min-width: 1024px) 18vw" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4">Why Choose Us</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Premium T-Shirt Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We combine creativity, quality, and efficiency to deliver exceptional custom t-shirts that exceed your expectations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-4">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4">Featured Products</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Popular T-Shirt Categories
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our most popular categories and get inspired for your next custom t-shirt project.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full overflow-hidden">
                  <div className="relative h-48">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <Badge className="absolute top-2 left-2">{product.category}</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{product.name}</CardTitle>
                      <span className="text-xl font-bold text-primary">${product.price}</span>
                    </div>
                    <CardDescription>{product.description}</CardDescription>
                  </CardHeader>
                  <CardFooter className="pt-0">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{product.rating}</span>
                        <span className="text-sm text-muted-foreground">({product.reviews})</span>
                      </div>
                      <Button size="sm">View Details</Button>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button size="lg" variant="outline" asChild>
              <Link href="/portfolio">View All Products</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our satisfied customers have to say about our services.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <Image
                        src={testimonial.avatar}
                        alt={`${testimonial.name} avatar`}
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                      />
                      <div>
                        <CardTitle className="text-base">{testimonial.name}</CardTitle>
                        <CardDescription>{testimonial.role}</CardDescription>
                        <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              Ready to Create Your Custom T-Shirts?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Get started today and bring your vision to life with our professional design and printing services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg px-8">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8 border-white text-white hover:bg-white hover:text-primary">
                <Link href="/services">Our Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
