import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Building2, Users, Star, ArrowRight, Stethoscope, Heart, Shield } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2">
                <Heart className="h-8 w-8 text-primary" />
                <span className="text-2xl font-heading font-black text-primary">HealthCare Jobs</span>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/jobs" className="text-foreground hover:text-primary transition-colors">
                Find Jobs
              </Link>
              <Link href="/companies" className="text-foreground hover:text-primary transition-colors">
                Companies
              </Link>
              <Link href="/pricing" className="text-foreground hover:text-primary transition-colors">
                Pricing
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                About
              </Link>
            </nav>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild>
                <Link href="/post-job">Post a Job</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-card to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-heading font-black text-foreground mb-6 text-balance">
              The #1 Healthcare Job Board
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
              Find your next role or hire the right talent fast. Connect with top healthcare professionals and medical
              institutions seamlessly.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="flex flex-col md:flex-row gap-3 p-2 bg-background rounded-lg border shadow-lg">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                  <Input
                    placeholder="Job title, keywords, or company"
                    className="pl-10 border-0 focus-visible:ring-0 text-lg"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                  <Input placeholder="Location" className="pl-10 border-0 focus-visible:ring-0 text-lg" />
                </div>
                <Button size="lg" className="px-8">
                  Search Jobs
                </Button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6" asChild>
                <Link href="/jobs">Find Jobs</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent" asChild>
                <Link href="/post-job">Post a Job</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple steps to connect healthcare professionals with their ideal opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Sign Up</h3>
              <p className="text-muted-foreground">
                Create your profile as a healthcare professional or medical institution
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Post or Browse</h3>
              <p className="text-muted-foreground">Post job openings or browse thousands of healthcare opportunities</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Get Matched</h3>
              <p className="text-muted-foreground">
                Connect with the perfect candidates or find your dream healthcare role
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-4xl font-heading font-bold text-foreground mb-2">Featured Jobs</h2>
              <p className="text-muted-foreground">Top healthcare opportunities from leading medical institutions</p>
            </div>
            <Badge variant="secondary" className="text-sm">
              Sponsored
            </Badge>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Registered Nurse - ICU",
                company: "City General Hospital",
                location: "New York, NY",
                type: "Full-time",
                salary: "$75,000 - $95,000",
                sponsored: true,
              },
              {
                title: "Physician Assistant",
                company: "HealthCare Partners",
                location: "Los Angeles, CA",
                type: "Full-time",
                salary: "$110,000 - $130,000",
                sponsored: false,
              },
              {
                title: "Medical Technologist",
                company: "Regional Medical Center",
                location: "Chicago, IL",
                type: "Full-time",
                salary: "$60,000 - $75,000",
                sponsored: true,
              },
            ].map((job, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg font-heading font-bold">{job.title}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <Building2 className="h-4 w-4" />
                        {job.company}
                      </CardDescription>
                    </div>
                    {job.sponsored && (
                      <Badge variant="secondary" className="text-xs">
                        Sponsored
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      {job.location}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{job.type}</span>
                      <span className="text-sm font-bold text-primary">{job.salary}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-transparent" variant="outline">
                    Apply Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <Link href="/jobs">
                View All Jobs <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">Why Choose HealthCare Jobs?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The most trusted platform for healthcare recruitment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Healthcare Focused</h3>
              <p className="text-muted-foreground">
                Exclusively designed for medical professionals and healthcare institutions
              </p>
            </Card>

            <Card className="text-center p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Seamless Connections</h3>
              <p className="text-muted-foreground">
                Advanced matching algorithm connects the right talent with the right opportunities
              </p>
            </Card>

            <Card className="text-center p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Trusted Platform</h3>
              <p className="text-muted-foreground">
                Verified employers and secure application process for peace of mind
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-6 text-balance">
              "HealthCare Jobs made hiring nurses 3x faster. The quality of candidates is exceptional."
            </blockquote>
            <div className="text-lg text-muted-foreground">
              <p className="font-medium">Dr. Sarah Johnson</p>
              <p>Chief Medical Officer, HealthCorp</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-heading font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of healthcare professionals and medical institutions finding success on our platform
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
              <Link href="/jobs">Browse Jobs</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
          <p className="text-sm mt-6 opacity-75">Plans start at just $200/month</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-6 w-6 text-primary" />
                <span className="text-xl font-heading font-black text-primary">HealthCare Jobs</span>
              </div>
              <p className="text-muted-foreground text-sm">
                The leading job board connecting healthcare professionals with top medical institutions.
              </p>
            </div>

            <div>
              <h4 className="font-heading font-bold mb-4">For Job Seekers</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/jobs" className="text-muted-foreground hover:text-primary">
                    Browse Jobs
                  </Link>
                </li>
                <li>
                  <Link href="/companies" className="text-muted-foreground hover:text-primary">
                    Companies
                  </Link>
                </li>
                <li>
                  <Link href="/career-advice" className="text-muted-foreground hover:text-primary">
                    Career Advice
                  </Link>
                </li>
                <li>
                  <Link href="/salary-guide" className="text-muted-foreground hover:text-primary">
                    Salary Guide
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold mb-4">For Employers</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/post-job" className="text-muted-foreground hover:text-primary">
                    Post a Job
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-muted-foreground hover:text-primary">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/recruiting-solutions" className="text-muted-foreground hover:text-primary">
                    Recruiting Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/employer-resources" className="text-muted-foreground hover:text-primary">
                    Resources
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="text-muted-foreground hover:text-primary">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-muted-foreground hover:text-primary">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-muted-foreground hover:text-primary">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-muted-foreground hover:text-primary">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 HealthCare Jobs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
