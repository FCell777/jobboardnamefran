import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, DollarSign, Users, Briefcase, Heart } from "lucide-react"

export default function CareersPage() {
  const openPositions = [
    {
      title: "Senior Full-Stack Developer",
      department: "Engineering",
      location: "Remote / San Francisco",
      type: "Full-time",
      salary: "$120k - $160k",
      description: "Join our engineering team to build the future of healthcare recruitment technology.",
    },
    {
      title: "Healthcare Recruitment Specialist",
      department: "Operations",
      location: "New York, NY",
      type: "Full-time",
      salary: "$70k - $90k",
      description:
        "Help healthcare professionals find their dream jobs while building relationships with top medical institutions.",
    },
    {
      title: "Product Designer",
      department: "Design",
      location: "Remote",
      type: "Full-time",
      salary: "$90k - $120k",
      description: "Design intuitive experiences that make healthcare recruitment seamless and delightful.",
    },
    {
      title: "Customer Success Manager",
      department: "Customer Success",
      location: "Chicago, IL",
      type: "Full-time",
      salary: "$65k - $85k",
      description: "Ensure our healthcare clients achieve success and grow their teams effectively.",
    },
  ]

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance, mental health support, and wellness programs",
    },
    {
      icon: Clock,
      title: "Work-Life Balance",
      description: "Flexible hours, unlimited PTO, and remote work options",
    },
    {
      icon: Users,
      title: "Professional Growth",
      description: "Learning stipend, conference attendance, and mentorship programs",
    },
    {
      icon: DollarSign,
      title: "Competitive Package",
      description: "Competitive salary, equity options, and performance bonuses",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4 bg-cyan-100 text-cyan-800">
            Careers at Fran
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Build the Future of Healthcare Recruitment
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Join our mission to connect healthcare professionals with meaningful opportunities. We're looking for
            passionate individuals who want to make a difference.
          </p>
          <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700">
            View Open Positions
          </Button>
        </div>
      </section>

      {/* Why Work Here */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Work at Fran?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're building something meaningful - a platform that helps healthcare professionals find fulfilling
              careers while helping organizations build stronger teams.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <benefit.icon className="h-12 w-12 text-cyan-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Open Positions</h2>
            <p className="text-gray-600">Join our growing team and help shape the future of healthcare recruitment</p>
          </div>

          <div className="space-y-6">
            {openPositions.map((position, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl text-gray-900 mb-2">{position.title}</CardTitle>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {position.department}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {position.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {position.type}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          {position.salary}
                        </div>
                      </div>
                    </div>
                    <Button className="bg-cyan-600 hover:bg-cyan-700 shrink-0">Apply Now</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{position.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Culture</h2>
            <p className="text-gray-600">What makes Fran a great place to work</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation First</h3>
                <p className="text-gray-600">
                  We encourage creative thinking and provide the resources to turn great ideas into reality.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Collaborative Environment</h3>
                <p className="text-gray-600">
                  Work alongside talented individuals who are passionate about making healthcare better.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Impact-Driven</h3>
                <p className="text-gray-600">
                  Every day, you'll know that your work is helping healthcare professionals find meaningful careers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Don't See the Right Role?</h2>
          <p className="text-gray-600 mb-8">
            We're always looking for talented individuals who share our passion for healthcare. Send us your resume and
            let us know how you'd like to contribute.
          </p>
          <Button size="lg" variant="outline" className="border-cyan-600 text-cyan-600 hover:bg-cyan-50 bg-transparent">
            Send Us Your Resume
          </Button>
        </div>
      </section>
    </div>
  )
}
