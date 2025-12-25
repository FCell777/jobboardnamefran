"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Check,
  X,
  Heart,
  ArrowLeft,
  Star,
  Target,
  BarChart3,
  Users,
  Megaphone,
  TrendingUp,
  Shield,
  Headphones,
} from "lucide-react"
import Link from "next/link"

const pricingTiers = [
  {
    name: "Essential",
    price: { monthly: 200, yearly: 2000 },
    description: "Perfect for small to medium healthcare facilities",
    features: [
      "Up to 100 job postings per month",
      "Standard job listing visibility",
      "Basic applicant tracking",
      "Email support",
      "Job posting templates",
      "Basic analytics dashboard",
      "30-day job posting duration",
      "Standard search placement",
    ],
    limitations: [
      "No sponsored job placements",
      "No social media advertising",
      "Limited analytics",
      "No priority support",
    ],
    popular: false,
    cta: "Start Essential Plan",
  },
  {
    name: "Professional",
    price: { monthly: 500, yearly: 5000 },
    description: "Complete solution for large healthcare organizations",
    features: [
      "Unlimited job postings",
      "Sponsored job placements",
      "Facebook/Meta ad campaigns",
      "Advanced applicant tracking system",
      "Priority customer support",
      "Advanced analytics & reporting",
      "60-day job posting duration",
      "Featured job placement",
      "Custom branding options",
      "Dedicated account manager",
      "API access for integrations",
      "Bulk job posting tools",
      "Candidate database access",
      "Social media promotion",
    ],
    limitations: [],
    popular: true,
    cta: "Start Professional Plan",
  },
]

const faqs = [
  {
    question: "What's included in sponsored job placements?",
    answer:
      "Sponsored jobs appear at the top of search results and in featured sections across our platform. They receive 3x more visibility than standard postings and are highlighted with special badges to attract top candidates.",
  },
  {
    question: "How do Facebook/Meta ad campaigns work?",
    answer:
      "Our Professional plan includes managed Facebook and Instagram advertising campaigns for your job postings. We create targeted ads to reach healthcare professionals in your area, manage the campaigns, and provide detailed performance reports.",
  },
  {
    question: "Can I upgrade or downgrade my plan anytime?",
    answer:
      "Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades take effect at the next billing cycle. We'll prorate any charges accordingly.",
  },
  {
    question: "What happens if I exceed 100 jobs on the Essential plan?",
    answer:
      "If you need to post more than 100 jobs, you can either upgrade to Professional for unlimited postings or purchase additional job credits at $3 per job posting.",
  },
  {
    question: "Do you offer custom enterprise solutions?",
    answer:
      "Yes, we offer custom enterprise packages for large healthcare systems with multiple locations. Contact our sales team to discuss your specific needs and get a custom quote.",
  },
  {
    question: "What kind of support do you provide?",
    answer:
      "Essential plan includes email support with 24-48 hour response time. Professional plan includes priority support with dedicated account management, phone support, and same-day response times.",
  },
]

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Link>
              </Button>
              <div className="flex items-center space-x-2">
                <Heart className="h-6 w-6 text-primary" />
                <span className="text-xl font-heading font-black text-primary">HealthCare Jobs</span>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/jobs" className="text-foreground hover:text-primary transition-colors">
                Find Jobs
              </Link>
              <Link href="/companies" className="text-foreground hover:text-primary transition-colors">
                Companies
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
      <section className="py-16 bg-gradient-to-br from-card to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-heading font-black text-foreground mb-6 text-balance">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
              Choose the perfect plan for your healthcare organization. Start hiring top medical talent today with our
              flexible pricing options.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className={`text-sm ${!isYearly ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                Monthly
              </span>
              <Switch checked={isYearly} onCheckedChange={setIsYearly} className="data-[state=checked]:bg-primary" />
              <span className={`text-sm ${isYearly ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                Yearly
              </span>
              <Badge variant="secondary" className="ml-2">
                Save 17%
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <Card key={index} className={`relative ${tier.popular ? "border-primary shadow-lg scale-105" : ""}`}>
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">
                      <Star className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-heading font-bold">{tier.name}</CardTitle>
                  <CardDescription className="text-base">{tier.description}</CardDescription>

                  <div className="mt-4">
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-heading font-black text-foreground">
                        ${isYearly ? tier.price.yearly : tier.price.monthly}
                      </span>
                      <span className="text-muted-foreground ml-2">/{isYearly ? "year" : "month"}</span>
                    </div>
                    {isYearly && (
                      <p className="text-sm text-muted-foreground mt-1">
                        ${Math.round(tier.price.yearly / 12)}/month billed annually
                      </p>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <Button
                    className={`w-full ${tier.popular ? "bg-primary hover:bg-primary/90" : ""}`}
                    size="lg"
                    asChild
                  >
                    <Link href="/signup">{tier.cta}</Link>
                  </Button>

                  <div>
                    <h4 className="font-heading font-bold mb-3">What's included:</h4>
                    <ul className="space-y-2">
                      {tier.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {tier.limitations.length > 0 && (
                    <div>
                      <h4 className="font-heading font-bold mb-3 text-muted-foreground">Not included:</h4>
                      <ul className="space-y-2">
                        {tier.limitations.map((limitation, limitationIndex) => (
                          <li key={limitationIndex} className="flex items-start gap-2">
                            <X className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">Compare Plans</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See exactly what's included in each plan to make the best choice for your organization
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-4 px-4 font-heading font-bold">Features</th>
                    <th className="text-center py-4 px-4 font-heading font-bold">Essential</th>
                    <th className="text-center py-4 px-4 font-heading font-bold">Professional</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {[
                    { feature: "Job Postings", essential: "Up to 100/month", professional: "Unlimited" },
                    { feature: "Sponsored Placements", essential: false, professional: true },
                    { feature: "Facebook/Meta Ads", essential: false, professional: true },
                    { feature: "Analytics Dashboard", essential: "Basic", professional: "Advanced" },
                    { feature: "Customer Support", essential: "Email", professional: "Priority + Phone" },
                    { feature: "Job Duration", essential: "30 days", professional: "60 days" },
                    { feature: "API Access", essential: false, professional: true },
                    { feature: "Custom Branding", essential: false, professional: true },
                    { feature: "Dedicated Account Manager", essential: false, professional: true },
                  ].map((row, index) => (
                    <tr key={index}>
                      <td className="py-4 px-4 font-medium">{row.feature}</td>
                      <td className="py-4 px-4 text-center">
                        {typeof row.essential === "boolean" ? (
                          row.essential ? (
                            <Check className="h-5 w-5 text-primary mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-muted-foreground mx-auto" />
                          )
                        ) : (
                          <span className="text-sm">{row.essential}</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center">
                        {typeof row.professional === "boolean" ? (
                          row.professional ? (
                            <Check className="h-5 w-5 text-primary mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-muted-foreground mx-auto" />
                          )
                        ) : (
                          <span className="text-sm">{row.professional}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Add-on Services */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">Boost Your Hiring</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Enhance your recruitment with our premium add-on services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading font-bold">Sponsored Job Boost</CardTitle>
                <CardDescription>Get 5x more visibility for critical positions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-heading font-bold mb-2">$50</div>
                <p className="text-sm text-muted-foreground mb-4">per job, per week</p>
                <ul className="text-sm space-y-1 mb-4">
                  <li>Top search placement</li>
                  <li>Featured badge</li>
                  <li>Homepage visibility</li>
                  <li>Email newsletter inclusion</li>
                </ul>
                <Button variant="outline" className="w-full bg-transparent">
                  Add to Plan
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Megaphone className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading font-bold">Social Media Campaigns</CardTitle>
                <CardDescription>Targeted Facebook & Instagram advertising</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-heading font-bold mb-2">$200</div>
                <p className="text-sm text-muted-foreground mb-4">per campaign</p>
                <ul className="text-sm space-y-1 mb-4">
                  <li>Targeted audience reach</li>
                  <li>Professional ad creative</li>
                  <li>Campaign optimization</li>
                  <li>Performance reporting</li>
                </ul>
                <Button variant="outline" className="w-full bg-transparent">
                  Add to Plan
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading font-bold">Premium Analytics</CardTitle>
                <CardDescription>Advanced insights and recruitment metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-heading font-bold mb-2">$100</div>
                <p className="text-sm text-muted-foreground mb-4">per month</p>
                <ul className="text-sm space-y-1 mb-4">
                  <li>Detailed candidate analytics</li>
                  <li>Market salary insights</li>
                  <li>Competitor analysis</li>
                  <li>Custom reporting</li>
                </ul>
                <Button variant="outline" className="w-full bg-transparent">
                  Add to Plan
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about our pricing and features
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg font-heading font-bold">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
            <div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-bold mb-2">Secure & Compliant</h3>
              <p className="text-sm text-muted-foreground">HIPAA compliant platform with enterprise-grade security</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-bold mb-2">10,000+ Employers</h3>
              <p className="text-sm text-muted-foreground">Trusted by healthcare organizations nationwide</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-bold mb-2">3x Faster Hiring</h3>
              <p className="text-sm text-muted-foreground">Average time to fill positions reduced significantly</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Headphones className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-bold mb-2">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">Dedicated support team ready to help you succeed</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-heading font-bold mb-4">Ready to Start Hiring?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of healthcare organizations finding top talent on our platform. Start your free trial today.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
              <Link href="/signup">Start Free Trial</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/contact">Contact Sales</Link>
            </Button>
          </div>
          <p className="text-sm mt-6 opacity-75">No credit card required • 14-day free trial • Cancel anytime</p>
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
