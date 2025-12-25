"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Search,
  MapPin,
  Building2,
  Clock,
  DollarSign,
  Heart,
  Bookmark,
  ArrowLeft,
  SlidersHorizontal,
} from "lucide-react"
import Link from "next/link"

// Mock job data
const mockJobs = [
  {
    id: 1,
    title: "Registered Nurse - ICU",
    company: "City General Hospital",
    location: "New York, NY",
    type: "Full-time",
    experience: "2-5 years",
    salary: "$75,000 - $95,000",
    posted: "2 days ago",
    sponsored: true,
    description: "Join our dynamic ICU team providing critical care to patients...",
    requirements: ["BSN degree", "2+ years ICU experience", "BLS certification"],
    benefits: ["Health insurance", "401k matching", "Paid time off"],
  },
  {
    id: 2,
    title: "Physician Assistant - Emergency Medicine",
    company: "HealthCare Partners",
    location: "Los Angeles, CA",
    type: "Full-time",
    experience: "3-7 years",
    salary: "$110,000 - $130,000",
    posted: "1 day ago",
    sponsored: false,
    description: "Seeking experienced PA for busy emergency department...",
    requirements: ["Master's degree", "PA-C certification", "Emergency medicine experience"],
    benefits: ["Competitive salary", "Medical benefits", "CME allowance"],
  },
  {
    id: 3,
    title: "Medical Technologist",
    company: "Regional Medical Center",
    location: "Chicago, IL",
    type: "Full-time",
    experience: "1-3 years",
    salary: "$60,000 - $75,000",
    posted: "3 days ago",
    sponsored: true,
    description: "Laboratory position for clinical testing and analysis...",
    requirements: ["Bachelor's in Medical Technology", "ASCP certification", "Lab experience"],
    benefits: ["Health coverage", "Retirement plan", "Professional development"],
  },
  {
    id: 4,
    title: "Physical Therapist",
    company: "Rehabilitation Associates",
    location: "Houston, TX",
    type: "Part-time",
    experience: "1-5 years",
    salary: "$70,000 - $85,000",
    posted: "1 week ago",
    sponsored: false,
    description: "Outpatient orthopedic physical therapy position...",
    requirements: ["DPT degree", "State license", "Orthopedic experience preferred"],
    benefits: ["Flexible schedule", "Health benefits", "Continuing education"],
  },
  {
    id: 5,
    title: "Pharmacist - Clinical",
    company: "Metro Health System",
    location: "Phoenix, AZ",
    type: "Full-time",
    experience: "5+ years",
    salary: "$120,000 - $140,000",
    posted: "4 days ago",
    sponsored: true,
    description: "Clinical pharmacist role in acute care setting...",
    requirements: ["PharmD degree", "Board certification", "Clinical experience"],
    benefits: ["Excellent benefits", "Sign-on bonus", "Career advancement"],
  },
  {
    id: 6,
    title: "Respiratory Therapist",
    company: "Children's Medical Center",
    location: "Dallas, TX",
    type: "Full-time",
    experience: "2-4 years",
    salary: "$65,000 - $80,000",
    posted: "5 days ago",
    sponsored: false,
    description: "Pediatric respiratory therapy position...",
    requirements: ["Associate degree", "RRT certification", "Pediatric experience"],
    benefits: ["Health insurance", "Tuition reimbursement", "Paid holidays"],
  },
]

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [location, setLocation] = useState("")
  const [jobType, setJobType] = useState("All Types")
  const [experience, setExperience] = useState("All Levels")
  const [salaryRange, setSalaryRange] = useState("All Ranges")
  const [showFilters, setShowFilters] = useState(false)
  const [savedJobs, setSavedJobs] = useState<number[]>([])

  const toggleSaveJob = (jobId: number) => {
    setSavedJobs((prev) => (prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]))
  }

  const filteredJobs = mockJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLocation = !location || job.location.toLowerCase().includes(location.toLowerCase())
    const matchesType = !jobType || job.type === jobType
    const matchesExperience = !experience || job.experience === experience

    return matchesSearch && matchesLocation && matchesType && matchesExperience
  })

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

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-80">
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-4 lg:hidden">
                <h3 className="text-lg font-heading font-bold">Filters</h3>
                <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  {showFilters ? "Hide" : "Show"} Filters
                </Button>
              </div>

              <Card className={`${showFilters ? "block" : "hidden"} lg:block`}>
                <CardHeader>
                  <CardTitle className="text-lg font-heading font-bold">Search Filters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Search */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Job Title or Company</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Search jobs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="City, State"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Job Type */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Job Type</label>
                    <Select value={jobType} onValueChange={setJobType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select job type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All Types">All Types</SelectItem>
                        <SelectItem value="Full-time">Full-time</SelectItem>
                        <SelectItem value="Part-time">Part-time</SelectItem>
                        <SelectItem value="Contract">Contract</SelectItem>
                        <SelectItem value="Per Diem">Per Diem</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Experience Level */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Experience Level</label>
                    <Select value={experience} onValueChange={setExperience}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select experience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All Levels">All Levels</SelectItem>
                        <SelectItem value="Entry Level">Entry Level</SelectItem>
                        <SelectItem value="1-3 years">1-3 years</SelectItem>
                        <SelectItem value="2-5 years">2-5 years</SelectItem>
                        <SelectItem value="3-7 years">3-7 years</SelectItem>
                        <SelectItem value="5+ years">5+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Salary Range */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Salary Range</label>
                    <Select value={salaryRange} onValueChange={setSalaryRange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select salary range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All Ranges">All Ranges</SelectItem>
                        <SelectItem value="40k-60k">$40,000 - $60,000</SelectItem>
                        <SelectItem value="60k-80k">$60,000 - $80,000</SelectItem>
                        <SelectItem value="80k-100k">$80,000 - $100,000</SelectItem>
                        <SelectItem value="100k-120k">$100,000 - $120,000</SelectItem>
                        <SelectItem value="120k+">$120,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Job Categories */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Job Categories</label>
                    <div className="space-y-2">
                      {[
                        "Nursing",
                        "Physician",
                        "Allied Health",
                        "Administration",
                        "Pharmacy",
                        "Laboratory",
                        "Therapy",
                        "Emergency Medicine",
                      ].map((category) => (
                        <div key={category} className="flex items-center space-x-2">
                          <Checkbox id={category} />
                          <label htmlFor={category} className="text-sm">
                            {category}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="w-full"
                    onClick={() => {
                      setSearchTerm("")
                      setLocation("")
                      setJobType("All Types")
                      setExperience("All Levels")
                      setSalaryRange("All Ranges")
                    }}
                  >
                    Clear All Filters
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h1 className="text-3xl font-heading font-bold text-foreground mb-2">Healthcare Jobs</h1>
                <p className="text-muted-foreground">
                  {filteredJobs.length} jobs found
                  {searchTerm && ` for "${searchTerm}"`}
                  {location && ` in ${location}`}
                </p>
              </div>
              <div className="flex items-center space-x-2 mt-4 md:mt-0">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <Select defaultValue="newest">
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="salary-high">Salary: High to Low</SelectItem>
                    <SelectItem value="salary-low">Salary: Low to High</SelectItem>
                    <SelectItem value="relevance">Most Relevant</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Job Listings */}
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <Card key={job.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-xl font-heading font-bold hover:text-primary cursor-pointer">
                            <Link href={`/jobs/${job.id}`}>{job.title}</Link>
                          </CardTitle>
                          {job.sponsored && (
                            <Badge variant="secondary" className="text-xs">
                              Sponsored
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="flex items-center gap-4 text-base">
                          <span className="flex items-center gap-1">
                            <Building2 className="h-4 w-4" />
                            {job.company}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {job.posted}
                          </span>
                        </CardDescription>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => toggleSaveJob(job.id)} className="ml-4">
                        <Bookmark
                          className={`h-4 w-4 ${savedJobs.includes(job.id) ? "fill-current text-primary" : ""}`}
                        />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 line-clamp-2">{job.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline">{job.type}</Badge>
                      <Badge variant="outline">{job.experience}</Badge>
                      <Badge variant="outline" className="text-primary border-primary">
                        <DollarSign className="h-3 w-3 mr-1" />
                        {job.salary}
                      </Badge>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex gap-2">
                        <Button asChild>
                          <Link href={`/jobs/${job.id}`}>View Details</Link>
                        </Button>
                        <Button variant="outline">Quick Apply</Button>
                      </div>
                      <span className="text-sm text-muted-foreground">{job.posted}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8">
              <div className="flex items-center space-x-2">
                <Button variant="outline" disabled>
                  Previous
                </Button>
                <Button variant="outline" className="bg-primary text-primary-foreground">
                  1
                </Button>
                <Button variant="outline">2</Button>
                <Button variant="outline">3</Button>
                <Button variant="outline">Next</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
