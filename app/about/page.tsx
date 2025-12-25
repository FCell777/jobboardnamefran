import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, Target, Award, Shield } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4 bg-cyan-100 text-cyan-800">
            About Fran
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Connecting Healthcare Professionals with Their Perfect Career
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            We're revolutionizing healthcare recruitment by creating meaningful connections between talented
            professionals and leading healthcare organizations worldwide.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8 border-l-4 border-l-cyan-600">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <Target className="h-8 w-8 text-cyan-600 mr-3" />
                  <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To bridge the gap between exceptional healthcare talent and organizations that need them most. We
                  believe every healthcare professional deserves a fulfilling career that makes a difference in people's
                  lives.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 border-l-4 border-l-emerald-600">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <Heart className="h-8 w-8 text-emerald-600 mr-3" />
                  <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  A world where healthcare organizations can easily find the right talent, and healthcare professionals
                  can discover opportunities that align with their passion for healing and caring.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape how we serve the healthcare community.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <Shield className="h-12 w-12 text-cyan-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Trust & Integrity</h3>
                <p className="text-gray-600">
                  We maintain the highest standards of honesty and transparency in all our interactions.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <Users className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Community First</h3>
                <p className="text-gray-600">
                  We prioritize the needs of healthcare professionals and organizations above all else.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <Award className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Excellence</h3>
                <p className="text-gray-600">
                  We strive for excellence in every feature, service, and interaction we provide.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Impact</h2>
            <p className="text-gray-600">Making a difference in healthcare recruitment</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-cyan-600 mb-2">50K+</div>
              <div className="text-gray-600">Healthcare Professionals</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-emerald-600 mb-2">2,500+</div>
              <div className="text-gray-600">Healthcare Organizations</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">100K+</div>
              <div className="text-gray-600">Successful Placements</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-gray-600">Healthcare and technology experts dedicated to your success</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  SF
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">Sarah Foster</h3>
                <p className="text-cyan-600 mb-3">CEO & Co-Founder</p>
                <p className="text-gray-600 text-sm">
                  Former healthcare administrator with 15+ years in hospital management and recruitment.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  MC
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">Dr. Michael Chen</h3>
                <p className="text-emerald-600 mb-3">Chief Medical Officer</p>
                <p className="text-gray-600 text-sm">
                  Practicing physician and healthcare technology innovator with deep industry insights.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  AR
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">Alex Rodriguez</h3>
                <p className="text-orange-600 mb-3">CTO & Co-Founder</p>
                <p className="text-gray-600 text-sm">
                  Technology leader with expertise in building scalable platforms for healthcare.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Join Our Mission?</h2>
          <p className="text-gray-600 mb-8">
            Whether you're a healthcare professional looking for your next opportunity or an organization seeking top
            talent, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700">
              Find Healthcare Jobs
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-cyan-600 text-cyan-600 hover:bg-cyan-50 bg-transparent"
            >
              Post a Job
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
