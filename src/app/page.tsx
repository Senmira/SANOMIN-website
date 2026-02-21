'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Heart,
  Star,
  Clock,
  Shield,
  Users,
  BookOpen,
  Palette,
  Music,
  Gamepad2,
  Utensils,
  Moon,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Menu,
  X,
  Baby,
  Sparkles,
  GraduationCap,
  Send,
  CheckCircle
} from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    childAge: '',
    message: ''
  })
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      setFormData({ parentName: '', email: '', phone: '', childAge: '', message: '' })
    }, 3000)
  }

  const programs = [
    {
      icon: <Baby className="w-8 h-8" />,
      title: "Infant Care",
      age: "6 months - 1 year",
      description: "Gentle, nurturing care for our youngest learners with personalized attention and safe exploration.",
      color: "bg-coral-light text-coral",
      image: "/images/naptime.png"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Toddler Program",
      age: "1 - 2 years",
      description: "Active exploration and discovery through sensory play, music, and movement activities.",
      color: "bg-teal-light text-teal",
      image: "/images/activities.png"
    },
    {
      icon: <Gamepad2 className="w-8 h-8" />,
      title: "Pre-Nursery",
      age: "2 - 3 years",
      description: "Building independence and social skills through structured play and creative activities.",
      color: "bg-sunny-light text-peach",
      image: "/images/outdoor.png"
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Nursery & KG",
      age: "3 - 6 years",
      description: "Preparing for formal schooling with early literacy, numeracy, and critical thinking skills.",
      color: "bg-lavender-light text-lavender",
      image: "/images/hero.png"
    }
  ]

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Safe Environment",
      description: "24/7 CCTV surveillance, child-proofed spaces, and trained security personnel."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Qualified Teachers",
      description: "Certified early childhood educators with years of experience and passion for teaching."
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Play-Based Learning",
      description: "Research-backed curriculum that makes learning fun and engaging for every child."
    },
    {
      icon: <Utensils className="w-6 h-6" />,
      title: "Nutritious Meals",
      description: "Fresh, balanced meals prepared daily with attention to dietary requirements."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Flexible Timings",
      description: "Half-day and full-day programs with extended care options for working parents."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Parent Partnership",
      description: "Regular updates, parent-teacher meetings, and family involvement events."
    }
  ]

  const activities = [
    { icon: <Palette className="w-6 h-6" />, title: "Arts & Crafts", desc: "Creative expression" },
    { icon: <Music className="w-6 h-6" />, title: "Music & Dance", desc: "Rhythm & movement" },
    { icon: <Gamepad2 className="w-6 h-6" />, title: "Outdoor Play", desc: "Physical development" },
    { icon: <BookOpen className="w-6 h-6" />, title: "Story Time", desc: "Language skills" },
    { icon: <Moon className="w-6 h-6" />, title: "Nap Time", desc: "Rest & recharge" },
    { icon: <Utensils className="w-6 h-6" />, title: "Meals", desc: "Healthy eating" }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Parent of Emma, 4 years",
      content: "SANOMIN has been a blessing for our family. Emma has grown so much in confidence and loves going to school every day. The teachers are incredibly caring and professional.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Parent of Lucas, 3 years",
      content: "The play-based learning approach is exactly what we were looking for. Lucas comes home excited to share what he learned each day. Highly recommend SANOMIN!",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Parent of Aanya, 2 years",
      content: "The facilities are top-notch and the staff truly cares about each child's development. The daily updates and photos give us peace of mind while at work.",
      rating: 5
    }
  ]

  const galleryImages = [
    { src: "/images/hero.png", alt: "Children learning together", title: "Learning Together" },
    { src: "/images/activities.png", alt: "Arts and crafts activities", title: "Creative Arts" },
    { src: "/images/outdoor.png", alt: "Outdoor playground", title: "Outdoor Fun" },
    { src: "/images/dining.png", alt: "Healthy meals", title: "Nutritious Meals" },
    { src: "/images/team.png", alt: "Our caring teachers", title: "Our Teachers" },
    { src: "/images/naptime.png", alt: "Rest time", title: "Quiet Time" }
  ]

  const stats = [
    { number: "500+", label: "Happy Children" },
    { number: "15+", label: "Years Experience" },
    { number: "30+", label: "Qualified Staff" },
    { number: "100%", label: "Parent Satisfaction" }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-coral to-primary rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg md:text-xl">S</span>
              </div>
              <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-coral to-teal bg-clip-text text-transparent">
                SANOMIN
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#programs" className="text-foreground hover:text-primary transition-colors font-medium">Programs</a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors font-medium">About Us</a>
              <a href="#gallery" className="text-foreground hover:text-primary transition-colors font-medium">Gallery</a>
              <a href="#testimonials" className="text-foreground hover:text-primary transition-colors font-medium">Testimonials</a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors font-medium">Contact</a>
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button className="bg-primary hover:bg-coral text-white rounded-full px-6 shadow-lg hover:shadow-xl transition-all">
                Schedule Visit
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-muted"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <div className="flex flex-col gap-4">
                <a href="#programs" className="text-foreground hover:text-primary transition-colors font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Programs</a>
                <a href="#about" className="text-foreground hover:text-primary transition-colors font-medium py-2" onClick={() => setMobileMenuOpen(false)}>About Us</a>
                <a href="#gallery" className="text-foreground hover:text-primary transition-colors font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Gallery</a>
                <a href="#testimonials" className="text-foreground hover:text-primary transition-colors font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
                <a href="#contact" className="text-foreground hover:text-primary transition-colors font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Contact</a>
                <Button className="bg-primary hover:bg-coral text-white rounded-full w-full mt-2">
                  Schedule Visit
                </Button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-coral-light via-background to-teal-light">
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-sunny/30 rounded-full blur-2xl animate-float" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-lavender/30 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-40 right-20 w-16 h-16 bg-teal/30 rounded-full blur-xl animate-bounce-slow" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              <Badge className="bg-sunny-light text-peach border-0 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                ✨ Nurturing Young Minds Since 2008
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                Where Learning
                <span className="block bg-gradient-to-r from-coral via-primary to-teal bg-clip-text text-transparent">
                  Feels Like Play
                </span>
              </h1>
              <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto lg:mx-0 mb-8">
                At SANOMIN, we create a warm, nurturing environment where every child discovers the joy of learning through play, creativity, and exploration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="bg-primary hover:bg-coral text-white rounded-full px-8 shadow-lg hover:shadow-xl transition-all text-base">
                  Enroll Your Child
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 border-2 border-primary/30 hover:border-primary hover:bg-primary/5">
                  <Phone className="w-5 h-5 mr-2" />
                  Book a Tour
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-border/50">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center lg:text-left">
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-teal bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <div className="text-muted-foreground text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/hero.png"
                  alt="Happy children learning at SANOMIN"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
              {/* Floating Cards */}
              <div className="absolute -left-4 top-1/4 bg-white rounded-2xl shadow-xl p-4 animate-float z-20 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-sunny to-peach rounded-xl flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">5-Star</div>
                    <div className="text-sm text-muted-foreground">Rated Preschool</div>
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 bottom-1/4 bg-white rounded-2xl shadow-xl p-4 animate-float z-20 hidden md:block" style={{ animationDelay: '1.5s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal to-secondary rounded-xl flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">Safe & Caring</div>
                    <div className="text-sm text-muted-foreground">Environment</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <Badge className="bg-teal-light text-teal border-0 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Our Programs
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              Age-Appropriate Learning Programs
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We offer carefully designed programs for each developmental stage, ensuring every child receives the right balance of care, education, and fun.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <Card key={index} className="group border-0 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden rounded-2xl bg-white">
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    width={400}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className={`absolute top-3 left-3 ${program.color} p-2 rounded-xl`}>
                    {program.icon}
                  </div>
                </div>
                <CardContent className="p-5">
                  <Badge variant="secondary" className="mb-2 bg-muted text-muted-foreground text-xs">
                    {program.age}
                  </Badge>
                  <h3 className="text-lg font-bold text-foreground mb-2">{program.title}</h3>
                  <p className="text-muted-foreground text-sm">{program.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="py-16 md:py-24 bg-gradient-to-br from-teal-light/50 via-background to-lavender-light/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/team.png"
                  alt="Our caring teachers"
                  width={700}
                  height={500}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-primary/20 to-teal/20 rounded-3xl" />
            </div>

            {/* Content */}
            <div>
              <Badge className="bg-lavender-light text-lavender border-0 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                Why SANOMIN?
              </Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Place Where Children
                <span className="block bg-gradient-to-r from-primary to-teal bg-clip-text text-transparent">
                  Thrive & Grow
                </span>
              </h2>
              <p className="text-muted-foreground mb-8">
                With over 15 years of experience in early childhood education, SANOMIN provides a nurturing environment that promotes the holistic development of every child.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-white/80 backdrop-blur-sm hover:bg-white transition-colors">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-teal/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="text-primary">{feature.icon}</div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">{feature.title}</h4>
                      <p className="text-muted-foreground text-xs">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Activities */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-sunny-light text-peach border-0 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Daily Schedule
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              A Day at SANOMIN
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our carefully structured daily routine balances learning, play, and rest to ensure optimal development.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="group p-4 md:p-6 rounded-2xl bg-white shadow-md hover:shadow-xl transition-all text-center hover:-translate-y-1"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 mx-auto bg-gradient-to-br from-primary/10 to-teal/10 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <div className="text-primary">{activity.icon}</div>
                </div>
                <h4 className="font-semibold text-foreground text-sm md:text-base">{activity.title}</h4>
                <p className="text-muted-foreground text-xs">{activity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-16 md:py-24 bg-gradient-to-br from-sunny-light/30 via-background to-coral-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-coral-light text-coral border-0 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Our Gallery
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              Moments of Joy & Learning
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Take a peek into our vibrant classrooms and see the wonderful activities our children enjoy every day.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h4 className="font-semibold">{image.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-teal-light text-teal border-0 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Parent Testimonials
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Parents Say About Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear from families who have entrusted their children to SANOMIN.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all rounded-2xl bg-white overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-sunny text-sunny" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">&ldquo;{testimonial.content}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-gradient-to-br from-primary to-teal text-white font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-gradient-to-br from-coral-light/30 via-background to-teal-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <Badge className="bg-primary/10 text-primary border-0 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                Get In Touch
              </Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6">
                Ready to Join Our
                <span className="block bg-gradient-to-r from-primary to-teal bg-clip-text text-transparent">
                  SANOMIN Family?
                </span>
              </h2>
              <p className="text-muted-foreground mb-8">
                We would love to show you around our facility and answer any questions you may have. Schedule a visit today!
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-md">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-coral rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Visit Us</h4>
                    <p className="text-muted-foreground text-sm">123 Sunshine Lane, Happy Town, ST 12345</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-md">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal to-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Call Us</h4>
                    <p className="text-muted-foreground text-sm">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-md">
                  <div className="w-12 h-12 bg-gradient-to-br from-lavender to-purple-400 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Email Us</h4>
                    <p className="text-muted-foreground text-sm">hello@sanomin.com</p>
                  </div>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="mt-8 p-6 rounded-2xl bg-white shadow-lg">
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Operating Hours
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span className="font-medium text-foreground">7:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="font-medium text-foreground">8:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="font-medium text-foreground">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
              <h3 className="text-xl font-bold text-foreground mb-6">Schedule a Visit</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Parent/Guardian Name</label>
                  <Input
                    placeholder="Your full name"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className="rounded-xl border-border focus:border-primary focus:ring-primary"
                    required
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="rounded-xl border-border focus:border-primary focus:ring-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                    <Input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="rounded-xl border-border focus:border-primary focus:ring-primary"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Child&apos;s Age</label>
                  <Input
                    placeholder="e.g., 3 years"
                    value={formData.childAge}
                    onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                    className="rounded-xl border-border focus:border-primary focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Message (Optional)</label>
                  <Textarea
                    placeholder="Tell us about your child or any questions you have..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="rounded-xl border-border focus:border-primary focus:ring-primary resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-coral hover:from-coral hover:to-primary text-white rounded-xl py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
                  disabled={formSubmitted}
                >
                  {formSubmitted ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Schedule Visit
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-foreground via-gray-800 to-foreground text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-coral to-primary rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="text-2xl font-bold">SANOMIN</span>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                Nurturing young minds through play-based learning since 2008. We are committed to providing a safe, loving, and stimulating environment for your children.
              </p>
              <div className="flex gap-4">
                {['facebook', 'instagram', 'twitter', 'youtube'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                  >
                    <span className="sr-only">{social}</span>
                    <div className="w-5 h-5 bg-white/80 rounded" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {['About Us', 'Our Programs', 'Admissions', 'Parent Portal', 'Careers'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-300 hover:text-primary transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  123 Sunshine Lane, Happy Town, ST 12345
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <Phone className="w-4 h-4 text-primary" />
                  +1 (555) 123-4567
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-300">
                  <Mail className="w-4 h-4 text-primary" />
                  hello@sanomin.com
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} SANOMIN Preschool & Day Care. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
