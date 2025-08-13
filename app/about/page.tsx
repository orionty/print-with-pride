"use client"

import { motion } from "framer-motion"
import { CheckCircle, Users, Award, Target, Heart, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"

const values = [
  {
    icon: Heart,
    title: "Passion",
    description: "We're passionate about bringing your creative visions to life with exceptional quality and attention to detail."
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in every project, from initial design concepts to final product delivery."
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with our clients to ensure their vision is perfectly captured in every design."
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We embrace the latest printing technologies and design trends to deliver cutting-edge solutions."
  }
]

const team = [
  {
    name: "Alex Thompson",
    role: "Founder & Creative Director",
    description: "With over 10 years in graphic design and printing, Alex leads our creative vision and ensures every project meets our high standards.",
      image: "https://i.pravatar.cc/300?img=5"
  },
  {
    name: "Sarah Chen",
    role: "Lead Designer",
    description: "Sarah brings exceptional artistic talent to our team, creating unique designs that capture our clients' brand identity perfectly.",
      image: "https://i.pravatar.cc/300?img=1"
  },
  {
    name: "Mike Rodriguez",
    role: "Production Manager",
    description: "Mike oversees our printing operations, ensuring every t-shirt meets our quality standards and is delivered on time.",
      image: "https://i.pravatar.cc/300?img=12"
  },
  {
    name: "Emily Johnson",
    role: "Customer Success",
    description: "Emily works directly with clients to understand their needs and ensure an exceptional experience from start to finish.",
      image: "https://i.pravatar.cc/300?img=20"
  }
]

const stats = [
  { number: "10+", label: "Years Experience" },
  { number: "50K+", label: "T-Shirts Printed" },
  { number: "10K+", label: "Happy Customers" },
  { number: "99%", label: "Satisfaction Rate" }
]

const milestones = [
  {
    year: "2014",
    title: "Company Founded",
    description: "Started with a passion for quality design and printing"
  },
  {
    year: "2016",
    title: "First 1000 Customers",
    description: "Reached our first major milestone of satisfied customers"
  },
  {
    year: "2018",
    title: "Expanded Operations",
    description: "Opened larger facility to meet growing demand"
  },
  {
    year: "2020",
    title: "Digital Innovation",
    description: "Launched online design platform and streamlined ordering"
  },
  {
    year: "2022",
    title: "50K T-Shirts Milestone",
    description: "Printed our 50,000th custom t-shirt"
  },
  {
    year: "2024",
    title: "Industry Recognition",
    description: "Awarded 'Best Custom Printing Service' by Industry Association"
  }
]

export default function AboutPage() {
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
            <Badge variant="secondary" className="mb-4">About Print With Pride</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Crafting Quality Since <span className="gradient-text">2014</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              We're more than just a printing company. We're your creative partners, dedicated to bringing your vision to life 
              with exceptional quality, innovative designs, and unmatched customer service.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">Work With Us</Link>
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

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Badge variant="secondary" className="mb-4">Our Story</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                From Passion Project to Industry Leader
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Print With Pride began as a small passion project in 2014. Our founder, Alex Thompson, 
                  was frustrated with the lack of quality custom printing services that truly understood 
                  the importance of bringing creative visions to life.
                </p>
                <p>
                  What started in a garage with a single printing press has grown into a full-service 
                  design and printing company, serving thousands of customers nationwide. We've never 
                  lost sight of our core mission: delivering exceptional quality and service to every client.
                </p>
                <p>
                  Today, we're proud to be recognized as industry leaders, but we remain committed to 
                  the personal touch and attention to detail that made us who we are.
                </p>
              </div>
              <div className="flex space-x-4 mt-8">
                <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <span>Commitment to quality and customer satisfaction</span>
              </div>
              <div className="flex space-x-4 mt-2">
                <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <span>Innovative printing technologies and techniques</span>
              </div>
              <div className="flex space-x-4 mt-2">
                <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <span>Sustainable and eco-friendly practices</span>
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
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold mb-4">Our Mission</h3>
                  <p className="text-muted-foreground mb-6">
                    To empower individuals and businesses to express their unique identity through 
                    high-quality custom apparel that makes a lasting impression.
                  </p>
                  <h3 className="text-xl font-semibold mb-4">Our Vision</h3>
                  <p className="text-muted-foreground">
                    To be the most trusted and innovative custom printing partner, known for 
                    exceptional quality, creativity, and customer service.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4">Our Values</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              What Drives Us Every Day
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our core values guide everything we do, from the way we work with clients to the quality standards we maintain.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4">Meet Our Team</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              The People Behind the Magic
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our talented team combines creativity, technical expertise, and passion to deliver exceptional results for every project.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full">
                  <CardHeader>
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 relative">
                    <Image src={member.image} alt={member.name} fill className="object-cover" sizes="96px" />
                  </div>
                    <CardTitle className="text-xl">{member.name}</CardTitle>
                    <CardDescription className="text-primary font-medium">{member.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{member.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4">Our Journey</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              A Decade of Growth and Innovation
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From humble beginnings to industry recognition, here are the key milestones in our journey.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
                >
                  <div className="flex-1">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-xl">{milestone.title}</CardTitle>
                          <Badge variant="outline">{milestone.year}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="w-4 h-4 bg-primary rounded-full flex-shrink-0"></div>
                  <div className="flex-1 lg:block hidden"></div>
                </motion.div>
              ))}
            </div>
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
              Ready to Work Together?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Let's bring your vision to life with our expertise, creativity, and commitment to excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">Get Started Today</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white hover:text-primary">
                <Link href="/portfolio">View Our Work</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
