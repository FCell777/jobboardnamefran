"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  Briefcase,
  BarChart3,
  Settings,
  Bell,
  Plus,
  Search,
  MapPin,
  DollarSign,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  Calendar,
  CheckCircle,
  Heart,
  LogOut,
  Star,
  Target,
  Megaphone,
} from "lucide-react"
import Link from "next/link"

// Mock data
const companyData = {
  name: "HealthCare Medical Center",
  industry: "Hospital",
  size: "500-1000 employees",
  location: "New York, NY",
  logo: "/medical-hospital-logo.jpg",
}

const jobPostings = [
  {
    id: 1,
    title: "Registered Nurse - ICU",
    department: "Critical Care",
    location: "New York, NY",
    type: "Full-time",
    salary: "$75,000 - $95,000",
    posted: "2024-01-15",
    status: "Active",
    applications: 24,
    views: 156,
    sponsored: true,
  },
  {
    id: 2,
    title: "Physical Therapist",
    department: "Rehabilitation",
    location: "New York, NY",
    type: "Full-time",
    salary: "$70,000 - $85,000",
    posted: "2024-01-12",
    status: "Active",
    applications: 18,
    views: 98,
    sponsored: false,
  },
  {
    id: 3,
    title: "Medical Technologist",
    department: "Laboratory",
    location: "New York, NY",
    type: "Full-time",
    salary: "$60,000 - $75,000",
    posted: "2024-01-10",
    status: "Paused",
    applications: 12,
    views: 67,
    sponsored: false,
  },
]

const recentApplications = [
  {
    id: 1,
    candidateName: "Dr. Michael Chen",
    position: "Registered Nurse - ICU",
    appliedDate: "2024-01-16",
    status: "New",
    experience: "5 years",
    avatar: "/asian-male-doctor.png",
  },
  {
    id: 2,
    candidateName: "Sarah Williams",
    position: "Physical Therapist",
    appliedDate: "2024-01-15",
    status: "Reviewed",
    experience: "3 years",
    avatar: "/female-therapist.png",
  },
  {
    id: 3,
    candidateName: "James Rodriguez",
    position: "Medical Technologist",
    appliedDate: "2024-01-14",
    status: "Interview",
    experience: "7 years",
    avatar: "/male-lab-technician.jpg",
  },
]

export default function EmployerDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Paused":
        return "bg-yellow-100 text-yellow-800"
      case "Closed":
        return "bg-red-100 text-red-800"
      case "Draft":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getApplicationStatusColor = (status: string) => {
    switch (status) {
      case "New":
        return "bg-blue-100 text-blue-800"
      case "Reviewed":
        return "bg-yellow-100 text-yellow-800"
      case "Interview":
        return "bg-purple-100 text-purple-800"
      case "Hired":
        return "bg-green-100 text-green-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-primary" />
              <span className="text-xl font-heading font-black text-primary">HealthCare Jobs</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/candidates" className="text-foreground hover:text-primary transition-colors">
                Browse Candidates
              </Link>
              <Link href="/pricing" className="text-foreground hover:text-primary transition-colors">
                Pricing
              </Link>
              <Link href="/resources" className="text-foreground hover:text-primary transition-colors">
                Resources
              </Link>
            </nav>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Avatar className="h-8 w-8">
                <AvatarImage src={companyData.logo || "/placeholder.svg"} />
                <AvatarFallback>HC</AvatarFallback>
              </Avatar>
              <Button variant="ghost" size="sm">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <Avatar className="h-16 w-16 mx-auto mb-4">
                    <AvatarImage src={companyData.logo || "/placeholder.svg"} />
                    <AvatarFallback className="text-lg">HC</AvatarFallback>
                  </Avatar>
                  <h3 className="font-heading font-bold text-lg">{companyData.name}</h3>
                  <p className="text-muted-foreground text-sm">{companyData.industry}</p>
                  <p className="text-xs text-muted-foreground flex items-center justify-center mt-1">
                    <MapPin className="h-3 w-3 mr-1" />
                    {companyData.location}
                  </p>
                </div>

                <nav className="space-y-2">
                  <Button
                    variant={activeTab === "overview" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("overview")}
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Overview
                  </Button>
                  <Button
                    variant={activeTab === "jobs" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("jobs")}
                  >
                    <Briefcase className="h-4 w-4 mr-2" />
                    Job Postings
                  </Button>
                  <Button
                    variant={activeTab === "applications" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("applications")}
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Applications
                  </Button>
                  <Button
                    variant={activeTab === "analytics" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("analytics")}
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Analytics
                  </Button>
                  <Button
                    variant={activeTab === "sponsored" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("sponsored")}
                  >
                    <Target className="h-4 w-4 mr-2" />
                    Sponsored Jobs
                  </Button>
                  <Button
                    variant={activeTab === "settings" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("settings")}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                </nav>

                <div className="mt-6 pt-6 border-t">
                  <Button className="w-full" asChild>
                    <Link href="/post-job">
                      <Plus className="h-4 w-4 mr-2" />
                      Post New Job
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="overview" className="justify-start">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="jobs" className="justify-start">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Job Postings
                </TabsTrigger>
              </TabsList>

              {/* Jobs Management Tab */}
              <TabsContent value="jobs" className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">Manage Jobs</h2>
                    <p className="text-muted-foreground">View and manage all your job postings</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Button variant="outline" asChild className="bg-transparent">
                      <Link href="/dashboard/employer/sponsored">
                        <Megaphone className="h-4 w-4 mr-2" />
                        Sponsored Jobs & Ads
                      </Link>
                    </Button>
                    <Button asChild>
                      <Link href="/post-job">
                        <Plus className="h-4 w-4 mr-2" />
                        Post New Job
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  {jobPostings.map((job) => (
                    <Card key={job.id}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-heading font-bold text-lg">{job.title}</h3>
                              {job.sponsored && (
                                <Badge variant="secondary" className="text-xs">
                                  <Star className="h-3 w-3 mr-1" />
                                  Sponsored
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                              <span>{job.department}</span>
                              <span className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {job.location}
                              </span>
                              <span>{job.type}</span>
                              <span className="flex items-center gap-1">
                                <DollarSign className="h-4 w-4" />
                                {job.salary}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <span className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {job.applications} applications
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye className="h-4 w-4" />
                                {job.views} views
                              </span>
                              <span className="text-muted-foreground">
                                Posted {new Date(job.posted).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge className={getStatusColor(job.status)}>{job.status}</Badge>
                            <div className="mt-2 space-x-2">
                              <Button size="sm" variant="outline">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Overview Tab */}
              <TabsContent value="overview">
                <div className="space-y-6">
                  {/* Welcome Section */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-heading font-bold">Welcome back!</CardTitle>
                      <CardDescription>Here's an overview of your recruitment activity</CardDescription>
                    </CardHeader>
                  </Card>

                  {/* Stats Cards */}
                  <div className="grid md:grid-cols-4 gap-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Active Jobs</p>
                            <p className="text-2xl font-bold">8</p>
                          </div>
                          <Briefcase className="h-8 w-8 text-primary" />
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Total Applications</p>
                            <p className="text-2xl font-bold">156</p>
                          </div>
                          <Users className="h-8 w-8 text-primary" />
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Interviews</p>
                            <p className="text-2xl font-bold">12</p>
                          </div>
                          <Calendar className="h-8 w-8 text-primary" />
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Hires This Month</p>
                            <p className="text-2xl font-bold">5</p>
                          </div>
                          <CheckCircle className="h-8 w-8 text-primary" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Recent Applications */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-heading font-bold">Recent Applications</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recentApplications.map((application) => (
                          <div key={application.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center space-x-4">
                              <Avatar>
                                <AvatarImage src={application.avatar || "/placeholder.svg"} />
                                <AvatarFallback>
                                  {application.candidateName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="font-medium">{application.candidateName}</h4>
                                <p className="text-sm text-muted-foreground">{application.position}</p>
                                <p className="text-xs text-muted-foreground">{application.experience} experience</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge className={getApplicationStatusColor(application.status)}>
                                {application.status}
                              </Badge>
                              <p className="text-xs text-muted-foreground mt-1">
                                {new Date(application.appliedDate).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-heading font-bold">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-3 gap-4">
                        <Button className="h-auto p-4 flex-col" asChild>
                          <Link href="/post-job">
                            <Plus className="h-6 w-6 mb-2" />
                            Post New Job
                          </Link>
                        </Button>
                        <Button variant="outline" className="h-auto p-4 flex-col bg-transparent">
                          <Search className="h-6 w-6 mb-2" />
                          Browse Candidates
                        </Button>
                        <Button variant="outline" className="h-auto p-4 flex-col bg-transparent">
                          <Target className="h-6 w-6 mb-2" />
                          Promote Jobs
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Applications Tab */}
              <TabsContent value="applications">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-heading font-bold">Applications</CardTitle>
                      <CardDescription>Review and manage candidate applications</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-4 mb-6">
                        <Input placeholder="Search candidates..." className="flex-1" />
                        <Select defaultValue="all">
                          <SelectTrigger className="w-40">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="reviewed">Reviewed</SelectItem>
                            <SelectItem value="interview">Interview</SelectItem>
                            <SelectItem value="hired">Hired</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-4">
                        {recentApplications.map((application) => (
                          <Card key={application.id}>
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                  <Avatar className="h-12 w-12">
                                    <AvatarImage src={application.avatar || "/placeholder.svg"} />
                                    <AvatarFallback>
                                      {application.candidateName
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <h4 className="font-heading font-bold">{application.candidateName}</h4>
                                    <p className="text-sm text-muted-foreground">{application.position}</p>
                                    <p className="text-xs text-muted-foreground">
                                      {application.experience} experience • Applied{" "}
                                      {new Date(application.appliedDate).toLocaleDateString()}
                                    </p>
                                  </div>
                                </div>
                                <div className="text-right space-x-2">
                                  <Badge className={getApplicationStatusColor(application.status)}>
                                    {application.status}
                                  </Badge>
                                  <div className="mt-2 space-x-2">
                                    <Button size="sm">View Profile</Button>
                                    <Button size="sm" variant="outline">
                                      Message
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Sponsored Tab */}
              <TabsContent value="sponsored">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-heading font-bold">Sponsored Jobs & Advertising</CardTitle>
                      <CardDescription>
                        Boost your job visibility with sponsored placements and social media campaigns
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg flex items-center">
                              <Target className="h-5 w-5 mr-2" />
                              Sponsored Job Placements
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                              Get 5x more visibility with sponsored job placements
                            </p>
                            <div className="space-y-2 text-sm mb-4">
                              <div className="flex justify-between">
                                <span>Active Sponsored Jobs:</span>
                                <span className="font-medium">2</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Monthly Budget:</span>
                                <span className="font-medium">$400</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Remaining Budget:</span>
                                <span className="font-medium">$200</span>
                              </div>
                            </div>
                            <Button className="w-full">Promote More Jobs</Button>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg flex items-center">
                              <Megaphone className="h-5 w-5 mr-2" />
                              Social Media Campaigns
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                              Reach candidates on Facebook and Instagram
                            </p>
                            <div className="space-y-2 text-sm mb-4">
                              <div className="flex justify-between">
                                <span>Active Campaigns:</span>
                                <span className="font-medium">1</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Total Reach:</span>
                                <span className="font-medium">12,500</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Click-through Rate:</span>
                                <span className="font-medium">3.2%</span>
                              </div>
                            </div>
                            <Button className="w-full">Create Campaign</Button>
                          </CardContent>
                        </Card>
                      </div>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Campaign Performance</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div className="flex justify-between items-center p-4 border rounded-lg">
                              <div>
                                <h4 className="font-medium">ICU Nurse - Facebook Campaign</h4>
                                <p className="text-sm text-muted-foreground">Running for 7 days</p>
                              </div>
                              <div className="text-right">
                                <p className="font-medium">8,200 impressions</p>
                                <p className="text-sm text-muted-foreground">24 clicks</p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Analytics Tab */}
              <TabsContent value="analytics">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-heading font-bold">Analytics & Insights</CardTitle>
                      <CardDescription>
                        Track your recruitment performance and optimize your hiring strategy
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Job Performance</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="flex justify-between">
                                <span>Average Applications per Job:</span>
                                <span className="font-medium">18.5</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Average Time to Fill:</span>
                                <span className="font-medium">21 days</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Application to Interview Rate:</span>
                                <span className="font-medium">12%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Interview to Hire Rate:</span>
                                <span className="font-medium">35%</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Top Performing Jobs</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              <div className="flex justify-between items-center">
                                <span className="text-sm">Registered Nurse - ICU</span>
                                <span className="text-sm font-medium">24 applications</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm">Physical Therapist</span>
                                <span className="text-sm font-medium">18 applications</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm">Medical Technologist</span>
                                <span className="text-sm font-medium">12 applications</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-heading font-bold">Company Settings</CardTitle>
                      <CardDescription>Manage your company profile and account preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="font-heading font-bold">Notification Preferences</h3>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span>New applications</span>
                            <input type="checkbox" defaultChecked className="rounded" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Interview reminders</span>
                            <input type="checkbox" defaultChecked className="rounded" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Weekly analytics reports</span>
                            <input type="checkbox" defaultChecked className="rounded" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-heading font-bold">Billing & Subscription</h3>
                        <div className="p-4 border rounded-lg">
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="font-medium">Professional Plan</h4>
                              <p className="text-sm text-muted-foreground">Unlimited job postings + sponsored ads</p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium">$500/month</p>
                              <Button size="sm" variant="outline">
                                Manage
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>

                      <Button variant="destructive">Cancel Subscription</Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
