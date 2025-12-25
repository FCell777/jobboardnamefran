"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Building2, MapPin, Clock, DollarSign, Bookmark, Share2, Heart, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

// Mock job data - in real app this would come from API
const mockJob = {
  id: 1,
  title: "Registered Nurse - ICU",
  company: "City General Hospital",
  location: "New York, NY",
  type: "Full-time",
  experience: "2-5 years",
  salary: "$75,000 - $95,000",
  posted: "2 days ago",
  sponsored: true,
  description: `Join our dynamic ICU team providing critical care to patients in a state-of-the-art facility. We are seeking a dedicated Registered Nurse with ICU experience to provide exceptional patient care in our 40-bed intensive care unit.

Our ICU serves a diverse patient population with various critical conditions including post-surgical patients, trauma cases, and medical emergencies. You will work alongside a multidisciplinary team of physicians, specialists, and healthcare professionals committed to delivering the highest quality of care.

This position offers excellent opportunities for professional growth and development in a supportive environment. We provide comprehensive orientation and ongoing education to ensure your success in this challenging and rewarding role.`,
  requirements: [
    "Bachelor of Science in Nursing (BSN) degree required",
    "Current RN license in New York State",
    "Minimum 2 years of ICU experience preferred",
    "BLS and ACLS certification required",
    "Strong critical thinking and assessment skills",
    "Excellent communication and interpersonal skills",
    "Ability to work in a fast-paced, high-stress environment",
    "Experience with electronic health records (Epic preferred)",
  ],
  responsibilities: [
    "Provide direct patient care to critically ill patients",
    "Monitor patient vital signs and respond to changes in condition",
    "Administer medications and treatments as prescribed",
    "Collaborate with physicians and healthcare team members",
    "Educate patients and families about care plans",
    "Maintain accurate and timely documentation",
    "Participate in quality improvement initiatives",
    "Mentor new staff and nursing students",
  ],
  benefits: [
    "Competitive salary with shift differentials",
    "Comprehensive health, dental, and vision insurance",
    "401(k) retirement plan with hospital matching",
    "Paid time off and holiday pay",
    "Tuition reimbursement program",
    "Professional development opportunities",
    "Employee wellness programs",
    "Free parking and cafeteria discounts",
  ],
  companyInfo: {
    name: "City General Hospital",
    size: "1,000+ employees",
    type: "Non-profit Hospital",
    founded: "1952",
    description:
      "City General Hospital is a leading healthcare institution serving the New York metropolitan area for over 70 years. We are committed to providing exceptional patient care, advancing medical research, and training the next generation of healthcare professionals.",
  },
}

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const [isSaved, setIsSaved] = useState(false)
  const [hasApplied, setHasApplied] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/jobs">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Jobs
                </Link>
              </Button>
              <div className="flex items-center space-x-2">
                <Heart className="h-6 w-6 text-primary" />
                <span className="text-xl font-heading font-black text-primary">HealthCare Jobs</span>
              </div>
            </div>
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

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-2xl font-heading font-bold">{mockJob.title}</CardTitle>
                      {mockJob.sponsored && (
                        <Badge variant="secondary" className="text-xs">
                          Sponsored
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="flex flex-wrap items-center gap-4 text-base">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-4 w-4" />
                        {mockJob.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {mockJob.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Posted {mockJob.posted}
                      </span>
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => setIsSaved(!isSaved)}>
                      <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current text-primary" : ""}`} />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline">{mockJob.type}</Badge>
                  <Badge variant="outline">{mockJob.experience}</Badge>
                  <Badge variant="outline" className="text-primary border-primary">
                    <DollarSign className="h-3 w-3 mr-1" />
                    {mockJob.salary}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading font-bold">Job Description</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  {mockJob.description.split("\n\n").map((paragraph, index) => (
                    <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading font-bold">Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {mockJob.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Responsibilities */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading font-bold">Key Responsibilities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {mockJob.responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading font-bold">Benefits & Perks</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {mockJob.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-heading font-bold">Apply for this Position</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {hasApplied ? (
                  <div className="text-center py-4">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
                    <p className="font-medium text-green-700">Application Submitted!</p>
                    <p className="text-sm text-muted-foreground">
                      We'll review your application and get back to you soon.
                    </p>
                  </div>
                ) : (
                  <>
                    <Button className="w-full" size="lg" onClick={() => setHasApplied(true)}>
                      Apply Now
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      Quick Apply with Profile
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      By applying, you agree to our Terms of Service and Privacy Policy
                    </p>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading font-bold">About {mockJob.companyInfo.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Company Size:</span>
                    <span className="text-sm font-medium">{mockJob.companyInfo.size}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Type:</span>
                    <span className="text-sm font-medium">{mockJob.companyInfo.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Founded:</span>
                    <span className="text-sm font-medium">{mockJob.companyInfo.founded}</span>
                  </div>
                </div>
                <Separator />
                <p className="text-sm text-muted-foreground leading-relaxed">{mockJob.companyInfo.description}</p>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href={`/companies/${mockJob.company.toLowerCase().replace(/\s+/g, "-")}`}>
                    View Company Profile
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Similar Jobs */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading font-bold">Similar Jobs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { title: "ICU Nurse - Night Shift", company: "Metro Hospital", location: "Brooklyn, NY" },
                  { title: "Critical Care Nurse", company: "St. Mary's Medical", location: "Manhattan, NY" },
                  { title: "RN - Intensive Care", company: "Regional Health", location: "Queens, NY" },
                ].map((job, index) => (
                  <div key={index} className="border-b pb-3 last:border-b-0">
                    <h4 className="font-medium text-sm hover:text-primary cursor-pointer">{job.title}</h4>
                    <p className="text-xs text-muted-foreground">{job.company}</p>
                    <p className="text-xs text-muted-foreground">{job.location}</p>
                  </div>
                ))}
                <Button variant="outline" className="w-full bg-transparent" size="sm" asChild>
                  <Link href="/jobs">View More Jobs</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
