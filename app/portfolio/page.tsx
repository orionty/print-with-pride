"use client"

import { motion } from "framer-motion"
import { Star, Eye, Heart, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

const categories = ["All", "Business", "Sports", "Events", "Art", "Music", "Education"]

const portfolioItems = [
  {
    id: 1,
    title: "TechCorp Annual Conference",
    category: "Business",
    description: "Professional corporate t-shirts for tech conference with 500+ attendees",
      image: "https://picsum.photos/id/1010/1200/900",
    likes: 156,
    views: 2340,
    client: "TechCorp Inc.",
    year: "2024",
    tags: ["Corporate", "Conference", "Professional"]
  },
  {
    id: 2,
    title: "Lightning Basketball Team",
    category: "Sports",
    description: "Dynamic team jerseys with moisture-wicking fabric and bold graphics",
      image: "https://picsum.photos/id/1024/1200/900",
    likes: 203,
    views: 3120,
    client: "City Athletics",
    year: "2024",
    tags: ["Sports", "Team", "Performance"]
  },
  {
    id: 3,
    title: "Music Festival 2024",
    category: "Music",
    description: "Vibrant festival merchandise with eye-catching artistic designs",
      image: "https://picsum.photos/id/1044/1200/900",
    likes: 189,
    views: 2890,
    client: "Summer Beats Festival",
    year: "2024",
    tags: ["Festival", "Music", "Artistic"]
  },
  {
    id: 4,
    title: "Startup Pitch Competition",
    category: "Events",
    description: "Modern event t-shirts for entrepreneurship competition",
      image: "https://picsum.photos/id/1060/1200/900",
    likes: 127,
    views: 1980,
    client: "Innovation Hub",
    year: "2024",
    tags: ["Startup", "Competition", "Modern"]
  },
  {
    id: 5,
    title: "Art Gallery Opening",
    category: "Art",
    description: "Artistic commemorative t-shirts for gallery exhibition opening",
      image: "https://picsum.photos/id/1069/1200/900",
    likes: 234,
    views: 3450,
    client: "Metropolitan Gallery",
    year: "2024",
    tags: ["Art", "Gallery", "Commemorative"]
  },
  {
    id: 6,
    title: "University Graduation",
    category: "Education",
    description: "Class of 2024 graduation t-shirts with elegant design",
      image: "https://picsum.photos/id/1074/1200/900",
    likes: 298,
    views: 4120,
    client: "State University",
    year: "2024",
    tags: ["Graduation", "University", "Elegant"]
  },
  {
    id: 7,
    title: "Local Business Promo",
    category: "Business",
    description: "Promotional t-shirts for local restaurant chain launch",
      image: "https://picsum.photos/id/1080/1200/900",
    likes: 145,
    views: 2100,
    client: "Burger Palace",
    year: "2024",
    tags: ["Promotional", "Restaurant", "Local"]
  },
  {
    id: 8,
    title: "Charity Run Event",
    category: "Events",
    description: "Inspirational design for charity marathon with 1000+ participants",
      image: "https://picsum.photos/id/1084/1200/900",
    likes: 267,
    views: 3680,
    client: "Hope Foundation",
    year: "2024",
    tags: ["Charity", "Marathon", "Inspirational"]
  },
  {
    id: 9,
    title: "Rock Band Merchandise",
    category: "Music",
    description: "Edgy band merchandise for touring rock group",
      image: "https://picsum.photos/id/1081/1200/900",
    likes: 178,
    views: 2560,
    client: "Electric Storm",
    year: "2024",
    tags: ["Band", "Rock", "Merchandise"]
  }
]

const stats = [
  { number: "500+", label: "Projects Completed" },
  { number: "50K+", label: "T-Shirts Printed" },
  { number: "98%", label: "Client Satisfaction" },
  { number: "24hr", label: "Average Response Time" }
]

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [filteredItems, setFilteredItems] = useState(portfolioItems)

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    if (category === "All") {
      setFilteredItems(portfolioItems)
    } else {
      setFilteredItems(portfolioItems.filter(item => item.category === category))
    }
  }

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
            <Badge variant="secondary" className="mb-4">Our Portfolio</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Our <span className="gradient-text">Creative</span> Work
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Explore our diverse portfolio of custom t-shirt designs created for businesses, events, 
              sports teams, and organizations across various industries.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">Start Your Project</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Filter & Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Browse through our recent work and get inspired for your next custom t-shirt project.
            </p>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleCategoryChange(category)}
                  className="min-w-[80px]"
                >
                  {category}
                </Button>
              ))}
            </div>
          </motion.div>

          {/* Portfolio Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="h-full overflow-hidden">
                  <div className="relative overflow-hidden h-64">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button size="sm" variant="secondary">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                    <Badge className="absolute top-3 left-3">{item.category}</Badge>
                  </div>
                  
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{item.title}</CardTitle>
                        <CardDescription className="text-sm">{item.description}</CardDescription>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-muted-foreground mt-4">
                      <span>{item.client}</span>
                      <span>{item.year}</span>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {item.tags.map((tag, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  
                  <CardFooter className="pt-0">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Heart className="h-4 w-4" />
                          <span>{item.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Eye className="h-4 w-4" />
                          <span>{item.views}</span>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        Similar Design
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Load More Button */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button size="lg" variant="outline">
              Load More Projects
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Badge variant="secondary" className="mb-4">Our Approach</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                From Concept to Creation
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">🎯 Understanding Your Vision</h3>
                  <p className="text-muted-foreground">
                    We start by understanding your brand, audience, and goals to create designs that truly resonate.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-2">🎨 Creative Design Process</h3>
                  <p className="text-muted-foreground">
                    Our designers create multiple concepts, incorporating your feedback until we achieve perfection.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">⚙️ Precision Production</h3>
                  <p className="text-muted-foreground">
                    Using state-of-the-art equipment and premium materials, we bring your design to life with exceptional quality.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">✅ Quality Assurance</h3>
                  <p className="text-muted-foreground">
                    Every piece is carefully inspected to ensure it meets our high standards before shipping.
                  </p>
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
                <div className="space-y-6">
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Client Satisfaction</h4>
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">4.9/5 (500+ reviews)</span>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Quality Guarantee</h4>
                    <p className="text-sm text-muted-foreground">
                      100% satisfaction guarantee or your money back
                    </p>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Fast Turnaround</h4>
                    <p className="text-sm text-muted-foreground">
                      Most orders completed in 3-5 business days
                    </p>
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
              Ready to Create Something Amazing?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Let's work together to create custom t-shirts that perfectly represent your brand and vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">Start Your Project</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white hover:text-primary">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
