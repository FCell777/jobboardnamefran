"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  User,
  Briefcase,
  Bookmark,
  FileText,
  Settings,
  Bell,
  Search,
  MapPin,
  Building2,
  DollarSign,
  Eye,
  Download,
  Edit,
  Plus,
  Calendar,
  CheckCircle,
  XCircle,
  Heart,
  LogOut,
} from "lucide-react"
import Link from "next/link"

// Mock data
const candidateData = {
  name: "Dr. Sarah Johnson",
  title: "Registered Nurse - ICU",
  location: "New York, NY",
  email: "sarah.johnson@email.com",
  phone: "(555) 123-4567",
  experience: "5 years",
  profileCompletion: 85,
  avatar: "/professional-woman-doctor.png",
}

const appliedJobs = [
  {
    id: 1,
    title: "Senior ICU Nurse",
    company: "Mount Sinai Hospital",
    location: "New York, NY",
    appliedDate: "2024-01-15",
    status: "Under Review",
    salary: "$85,000 - $100,000",
  },
  {
    id: 2,
    title: "Critical Care Nurse",
    company: "NYU Langone Health",
    location: "New York, NY",
    appliedDate: "2024-01-12",
    status: "Interview Scheduled",
    salary: "$80,000 - $95,000",
  },
  {
    id: 3,
    title: "Emergency Room Nurse",
    company: "NewYork-Presbyterian",
    location: "New York, NY",
    appliedDate: "2024-01-10",
    status: "Rejected",
    salary: "$75,000 - $90,000",
  },
]

const savedJobs = [
  {
    id: 4,
    title: "Nurse Manager - ICU",
    company: "Memorial Sloan Kettering",
    location: "New York, NY",
    posted: "2 days ago",
    salary: "$95,000 - $110,000",
  },
  {
    id: 5,
    title: "Clinical Nurse Specialist",
    company: "Hospital for Special Surgery",
    location: "New York, NY",
    posted: "1 week ago",
    salary: "$90,000 - $105,000",
  },
]

const recentActivity = [
  { type: "application", message: "Applied to Senior ICU Nurse at Mount Sinai Hospital", date: "2 days ago" },
  { type: "save", message: "Saved Nurse Manager position at Memorial Sloan Kettering", date: "3 days ago" },
  { type: "profile", message: "Updated professional summary", date: "1 week ago" },
  { type: "interview", message: "Interview scheduled with NYU Langone Health", date: "1 week ago" },
]

export default function CandidateDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Under Review":
        return "bg-yellow-100 text-yellow-800"
      case "Interview Scheduled":
        return "bg-blue-100 text-blue-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      case "Accepted":
        return "bg-green-100 text-green-800"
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
              <Link href="/jobs" className="text-foreground hover:text-primary transition-colors">
                Browse Jobs
              </Link>
              <Link href="/companies" className="text-foreground hover:text-primary transition-colors">
                Companies
              </Link>
              <Link href="/salary-guide" className="text-foreground hover:text-primary transition-colors">
                Salary Guide
              </Link>
            </nav>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Avatar className="h-8 w-8">
                <AvatarImage src={candidateData.avatar || "/placeholder.svg"} />
                <AvatarFallback>SJ</AvatarFallback>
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
                  <Avatar className="h-20 w-20 mx-auto mb-4">
                    <AvatarImage src={candidateData.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-lg">SJ</AvatarFallback>
                  </Avatar>
                  <h3 className="font-heading font-bold text-lg">{candidateData.name}</h3>
                  <p className="text-muted-foreground">{candidateData.title}</p>
                  <p className="text-sm text-muted-foreground flex items-center justify-center mt-1">
                    <MapPin className="h-3 w-3 mr-1" />
                    {candidateData.location}
                  </p>
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span>Profile Completion</span>
                    <span>{candidateData.profileCompletion}%</span>
                  </div>
                  <Progress value={candidateData.profileCompletion} className="h-2" />
                </div>

                <nav className="space-y-2">
                  <Button
                    variant={activeTab === "overview" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("overview")}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Overview
                  </Button>
                  <Button
                    variant={activeTab === "applications" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("applications")}
                  >
                    <Briefcase className="h-4 w-4 mr-2" />
                    My Applications
                  </Button>
                  <Button
                    variant={activeTab === "saved" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("saved")}
                  >
                    <Bookmark className="h-4 w-4 mr-2" />
                    Saved Jobs
                  </Button>
                  <Button
                    variant={activeTab === "profile" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("profile")}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Profile & Resume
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
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Welcome Section */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-heading font-bold">
                      Welcome back, {candidateData.name.split(" ")[1]}!
                    </CardTitle>
                    <CardDescription>Here's what's happening with your job search</CardDescription>
                  </CardHeader>
                </Card>

                {/* Stats Cards */}
                <div className="grid md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Applications</p>
                          <p className="text-2xl font-bold">12</p>
                        </div>
                        <Briefcase className="h-8 w-8 text-primary" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Interviews</p>
                          <p className="text-2xl font-bold">3</p>
                        </div>
                        <Calendar className="h-8 w-8 text-primary" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Saved Jobs</p>
                          <p className="text-2xl font-bold">8</p>
                        </div>
                        <Bookmark className="h-8 w-8 text-primary" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Profile Views</p>
                          <p className="text-2xl font-bold">24</p>
                        </div>
                        <Eye className="h-8 w-8 text-primary" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-heading font-bold">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                          <div className="flex-1">
                            <p className="text-sm">{activity.message}</p>
                            <p className="text-xs text-muted-foreground">{activity.date}</p>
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
                        <Link href="/jobs">
                          <Search className="h-6 w-6 mb-2" />
                          Browse Jobs
                        </Link>
                      </Button>
                      <Button variant="outline" className="h-auto p-4 flex-col bg-transparent">
                        <FileText className="h-6 w-6 mb-2" />
                        Update Resume
                      </Button>
                      <Button variant="outline" className="h-auto p-4 flex-col bg-transparent">
                        <Edit className="h-6 w-6 mb-2" />
                        Edit Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "applications" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-heading font-bold">My Applications</CardTitle>
                    <CardDescription>Track the status of your job applications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {appliedJobs.map((job) => (
                        <Card key={job.id}>
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <h3 className="font-heading font-bold text-lg">{job.title}</h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                  <span className="flex items-center gap-1">
                                    <Building2 className="h-4 w-4" />
                                    {job.company}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <MapPin className="h-4 w-4" />
                                    {job.location}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <DollarSign className="h-4 w-4" />
                                    {job.salary}
                                  </span>
                                </div>
                                <p className="text-sm text-muted-foreground mt-2">
                                  Applied on {new Date(job.appliedDate).toLocaleDateString()}
                                </p>
                              </div>
                              <div className="text-right">
                                <Badge className={getStatusColor(job.status)}>{job.status}</Badge>
                                <div className="mt-2 space-x-2">
                                  <Button size="sm" variant="outline">
                                    View Details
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
            )}

            {activeTab === "saved" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-heading font-bold">Saved Jobs</CardTitle>
                    <CardDescription>Jobs you've bookmarked for later</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {savedJobs.map((job) => (
                        <Card key={job.id}>
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <h3 className="font-heading font-bold text-lg">{job.title}</h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                  <span className="flex items-center gap-1">
                                    <Building2 className="h-4 w-4" />
                                    {job.company}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <MapPin className="h-4 w-4" />
                                    {job.location}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <DollarSign className="h-4 w-4" />
                                    {job.salary}
                                  </span>
                                </div>
                                <p className="text-sm text-muted-foreground mt-2">Posted {job.posted}</p>
                              </div>
                              <div className="text-right space-x-2">
                                <Button size="sm">Apply Now</Button>
                                <Button size="sm" variant="outline">
                                  View Details
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "profile" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-heading font-bold">Profile & Resume</CardTitle>
                    <CardDescription>Manage your professional information and resume</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Resume</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-center py-8">
                            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <p className="text-sm text-muted-foreground mb-4">Sarah_Johnson_Resume.pdf</p>
                            <div className="space-y-2">
                              <Button size="sm" className="w-full">
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </Button>
                              <Button size="sm" variant="outline" className="w-full bg-transparent">
                                <Plus className="h-4 w-4 mr-2" />
                                Upload New
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Profile Completion</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div className="flex justify-between text-sm">
                              <span>Overall Progress</span>
                              <span>{candidateData.profileCompletion}%</span>
                            </div>
                            <Progress value={candidateData.profileCompletion} className="h-2" />

                            <div className="space-y-2 text-sm">
                              <div className="flex items-center justify-between">
                                <span className="flex items-center">
                                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                  Basic Information
                                </span>
                                <span>Complete</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="flex items-center">
                                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                  Work Experience
                                </span>
                                <span>Complete</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="flex items-center">
                                  <XCircle className="h-4 w-4 text-red-500 mr-2" />
                                  Skills & Certifications
                                </span>
                                <span>Incomplete</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <Button className="w-full">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-heading font-bold">Account Settings</CardTitle>
                    <CardDescription>Manage your account preferences and notifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="font-heading font-bold">Email Notifications</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span>Job recommendations</span>
                          <input type="checkbox" defaultChecked className="rounded" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Application updates</span>
                          <input type="checkbox" defaultChecked className="rounded" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span>New messages</span>
                          <input type="checkbox" defaultChecked className="rounded" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-heading font-bold">Privacy Settings</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span>Make profile visible to employers</span>
                          <input type="checkbox" defaultChecked className="rounded" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Allow direct messages from recruiters</span>
                          <input type="checkbox" defaultChecked className="rounded" />
                        </div>
                      </div>
                    </div>

                    <Button variant="destructive">Delete Account</Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
