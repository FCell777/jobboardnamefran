import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Megaphone,
  TrendingUp,
  Eye,
  Users,
  DollarSign,
  Target,
  Calendar,
  Settings,
  Play,
  Pause,
  Edit,
  BarChart3,
  Facebook,
  Instagram,
  Plus,
  Star,
  ArrowUp,
  ArrowDown,
} from "lucide-react"

const sponsoredJobs = [
  {
    id: "1",
    title: "Registered Nurse - ICU",
    status: "Active",
    budget: "$150",
    spent: "$89.50",
    impressions: "12,450",
    clicks: "234",
    applications: "23",
    ctr: "1.88%",
    cpa: "$3.89",
    startDate: "Dec 1, 2023",
    endDate: "Dec 31, 2023",
  },
  {
    id: "2",
    title: "Physical Therapist",
    status: "Paused",
    budget: "$100",
    spent: "$45.20",
    impressions: "8,920",
    clicks: "156",
    applications: "12",
    ctr: "1.75%",
    cpa: "$3.77",
    startDate: "Nov 15, 2023",
    endDate: "Dec 15, 2023",
  },
]

const metaCampaigns = [
  {
    id: "1",
    name: "Healthcare Professionals - Q4 2023",
    platform: "Facebook & Instagram",
    status: "Active",
    budget: "$500",
    spent: "$287.45",
    reach: "45,230",
    impressions: "89,450",
    clicks: "1,234",
    leads: "89",
    ctr: "1.38%",
    cpl: "$3.23",
    startDate: "Dec 1, 2023",
    endDate: "Dec 31, 2023",
  },
  {
    id: "2",
    name: "Nursing Recruitment Drive",
    platform: "Facebook",
    status: "Completed",
    budget: "$300",
    spent: "$300.00",
    reach: "28,940",
    impressions: "52,180",
    clicks: "892",
    leads: "67",
    ctr: "1.71%",
    cpl: "$4.48",
    startDate: "Nov 1, 2023",
    endDate: "Nov 30, 2023",
  },
]

export default function SponsoredJobsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Sponsored Jobs & Ad Management</h1>
              <p className="text-muted-foreground">Boost your job visibility and reach more qualified candidates</p>
            </div>
            <div className="flex items-center gap-4 mt-4 sm:mt-0">
              <Button variant="outline" className="bg-transparent">
                <Settings className="h-4 w-4 mr-2" />
                Campaign Settings
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Campaign
              </Button>
            </div>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Spend</p>
                    <p className="text-2xl font-bold text-foreground">$622.15</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUp className="h-3 w-3 text-green-500" />
                  <p className="text-xs text-green-500">+12% this month</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Impressions</p>
                    <p className="text-2xl font-bold text-foreground">110K</p>
                  </div>
                  <Eye className="h-8 w-8 text-accent" />
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUp className="h-3 w-3 text-green-500" />
                  <p className="text-xs text-green-500">+8% this week</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Applications</p>
                    <p className="text-2xl font-bold text-foreground">124</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-500" />
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUp className="h-3 w-3 text-green-500" />
                  <p className="text-xs text-green-500">+15% from ads</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Cost per Application</p>
                    <p className="text-2xl font-bold text-foreground">$5.02</p>
                  </div>
                  <Target className="h-8 w-8 text-green-500" />
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowDown className="h-3 w-3 text-green-500" />
                  <p className="text-xs text-green-500">-8% improvement</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="sponsored-jobs" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="sponsored-jobs">Sponsored Jobs</TabsTrigger>
              <TabsTrigger value="meta-campaigns">Meta Ad Campaigns</TabsTrigger>
              <TabsTrigger value="analytics">Performance Analytics</TabsTrigger>
            </TabsList>

            {/* Sponsored Jobs Tab */}
            <TabsContent value="sponsored-jobs" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Sponsored Job Listings</h2>
                  <p className="text-muted-foreground">Promote your jobs for maximum visibility</p>
                </div>
                <Button>
                  <Megaphone className="h-4 w-4 mr-2" />
                  Sponsor New Job
                </Button>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Active Sponsored Jobs</CardTitle>
                  <CardDescription>Jobs currently being promoted on the platform</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {sponsoredJobs.map((job) => (
                      <div key={job.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold text-lg">{job.title}</h3>
                              <Badge
                                className={
                                  job.status === "Active"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-yellow-100 text-yellow-800"
                                }
                              >
                                {job.status}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <p className="text-muted-foreground">Budget</p>
                                <p className="font-semibold">{job.budget}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Spent</p>
                                <p className="font-semibold">{job.spent}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Applications</p>
                                <p className="font-semibold">{job.applications}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Cost per Application</p>
                                <p className="font-semibold">{job.cpa}</p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              {job.status === "Active" ? (
                                <Pause className="h-4 w-4 mr-1" />
                              ) : (
                                <Play className="h-4 w-4 mr-1" />
                              )}
                              {job.status === "Active" ? "Pause" : "Resume"}
                            </Button>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <BarChart3 className="h-4 w-4 mr-1" />
                              Analytics
                            </Button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm border-t pt-4">
                          <div>
                            <p className="text-muted-foreground">Impressions</p>
                            <p className="font-semibold">{job.impressions}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Clicks</p>
                            <p className="font-semibold">{job.clicks}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">CTR</p>
                            <p className="font-semibold">{job.ctr}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Campaign Period</p>
                            <p className="font-semibold text-xs">
                              {job.startDate} - {job.endDate}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span>Budget Progress</span>
                            <span>
                              {(
                                (Number.parseFloat(job.spent.replace("$", "")) /
                                  Number.parseFloat(job.budget.replace("$", ""))) *
                                100
                              ).toFixed(0)}
                              %
                            </span>
                          </div>
                          <Progress
                            value={
                              (Number.parseFloat(job.spent.replace("$", "")) /
                                Number.parseFloat(job.budget.replace("$", ""))) *
                              100
                            }
                            className="h-2"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-0 text-center">
                    <Megaphone className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Sponsor Existing Job</h3>
                    <p className="text-muted-foreground text-sm mb-4">Boost visibility of your current job postings</p>
                    <Button variant="outline" className="bg-transparent">
                      Select Job to Sponsor
                    </Button>
                  </CardContent>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-0 text-center">
                    <Star className="h-12 w-12 text-accent mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Premium Spotlight</h3>
                    <p className="text-muted-foreground text-sm mb-4">Feature your job at the top of search results</p>
                    <Button variant="outline" className="bg-transparent">
                      Add Spotlight - $75
                    </Button>
                  </CardContent>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-0 text-center">
                    <TrendingUp className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Auto-Optimize</h3>
                    <p className="text-muted-foreground text-sm mb-4">Let AI optimize your campaigns automatically</p>
                    <Button variant="outline" className="bg-transparent">
                      Enable Auto-Optimize
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Meta Campaigns Tab */}
            <TabsContent value="meta-campaigns" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Meta Ad Campaigns</h2>
                  <p className="text-muted-foreground">Reach healthcare professionals on Facebook and Instagram</p>
                </div>
                <Button>
                  <Facebook className="h-4 w-4 mr-2" />
                  Create Meta Campaign
                </Button>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Active Meta Campaigns</CardTitle>
                  <CardDescription>Your Facebook and Instagram advertising campaigns</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {metaCampaigns.map((campaign) => (
                      <div key={campaign.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold text-lg">{campaign.name}</h3>
                              <Badge
                                className={
                                  campaign.status === "Active"
                                    ? "bg-green-100 text-green-800"
                                    : campaign.status === "Paused"
                                      ? "bg-yellow-100 text-yellow-800"
                                      : "bg-gray-100 text-gray-800"
                                }
                              >
                                {campaign.status}
                              </Badge>
                              <div className="flex items-center gap-1">
                                {campaign.platform.includes("Facebook") && (
                                  <Facebook className="h-4 w-4 text-blue-600" />
                                )}
                                {campaign.platform.includes("Instagram") && (
                                  <Instagram className="h-4 w-4 text-pink-600" />
                                )}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{campaign.platform}</p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <p className="text-muted-foreground">Budget</p>
                                <p className="font-semibold">{campaign.budget}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Spent</p>
                                <p className="font-semibold">{campaign.spent}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Leads Generated</p>
                                <p className="font-semibold">{campaign.leads}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Cost per Lead</p>
                                <p className="font-semibold">{campaign.cpl}</p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              {campaign.status === "Active" ? (
                                <Pause className="h-4 w-4 mr-1" />
                              ) : (
                                <Play className="h-4 w-4 mr-1" />
                              )}
                              {campaign.status === "Active" ? "Pause" : "Resume"}
                            </Button>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm border-t pt-4">
                          <div>
                            <p className="text-muted-foreground">Reach</p>
                            <p className="font-semibold">{campaign.reach}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Impressions</p>
                            <p className="font-semibold">{campaign.impressions}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Clicks</p>
                            <p className="font-semibold">{campaign.clicks}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">CTR</p>
                            <p className="font-semibold">{campaign.ctr}</p>
                          </div>
                        </div>

                        <div className="mt-4">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span>Campaign Progress</span>
                            <span>
                              {(
                                (Number.parseFloat(campaign.spent.replace("$", "")) /
                                  Number.parseFloat(campaign.budget.replace("$", ""))) *
                                100
                              ).toFixed(0)}
                              %
                            </span>
                          </div>
                          <Progress
                            value={
                              (Number.parseFloat(campaign.spent.replace("$", "")) /
                                Number.parseFloat(campaign.budget.replace("$", ""))) *
                              100
                            }
                            className="h-2"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Campaign Creation Options */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-3 mb-4">
                      <Facebook className="h-8 w-8 text-blue-600" />
                      <div>
                        <h3 className="text-lg font-semibold">Facebook Campaigns</h3>
                        <p className="text-sm text-muted-foreground">Reach professionals on Facebook</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span>Audience Size</span>
                        <span className="font-semibold">2.3M healthcare professionals</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg. Cost per Click</span>
                        <span className="font-semibold">$1.25</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg. CTR</span>
                        <span className="font-semibold">1.8%</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4">Create Facebook Campaign</Button>
                  </CardContent>
                </Card>

                <Card className="p-6">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-3 mb-4">
                      <Instagram className="h-8 w-8 text-pink-600" />
                      <div>
                        <h3 className="text-lg font-semibold">Instagram Campaigns</h3>
                        <p className="text-sm text-muted-foreground">Engage younger healthcare professionals</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span>Audience Size</span>
                        <span className="font-semibold">1.8M healthcare professionals</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg. Cost per Click</span>
                        <span className="font-semibold">$1.45</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg. CTR</span>
                        <span className="font-semibold">2.1%</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4">Create Instagram Campaign</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Performance Analytics</h2>
                <p className="text-muted-foreground">Detailed insights into your sponsored content performance</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">ROI</p>
                        <p className="text-2xl font-bold text-foreground">285%</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-green-500" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Return on ad spend</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Quality Score</p>
                        <p className="text-2xl font-bold text-foreground">8.7/10</p>
                      </div>
                      <Star className="h-8 w-8 text-yellow-500" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Above industry average</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Conversion Rate</p>
                        <p className="text-2xl font-bold text-foreground">12.5%</p>
                      </div>
                      <Target className="h-8 w-8 text-primary" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Clicks to applications</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Avg. Position</p>
                        <p className="text-2xl font-bold text-foreground">2.3</p>
                      </div>
                      <BarChart3 className="h-8 w-8 text-blue-500" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">In search results</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Top Performing Campaigns</CardTitle>
                    <CardDescription>Campaigns with the best ROI</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[...sponsoredJobs, ...metaCampaigns.slice(0, 1)].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium text-sm">{item.title || item.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {"applications" in item ? `${item.applications} applications` : `${item.leads} leads`} •
                              {"spent" in item ? ` $${item.spent}` : ` ${item.spent}`} spent
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-sm text-green-600">
                              {"cpa" in item ? item.cpa : item.cpl} CPA
                            </p>
                            <p className="text-xs text-muted-foreground">{"ctr" in item ? item.ctr : item.ctr} CTR</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Optimization Recommendations</CardTitle>
                    <CardDescription>AI-powered suggestions to improve performance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-start gap-2">
                          <TrendingUp className="h-4 w-4 text-blue-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-sm text-blue-900">Increase Budget for ICU Nurse Role</p>
                            <p className="text-xs text-blue-700">
                              This job has a 15% higher conversion rate. Consider increasing budget by $50.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-start gap-2">
                          <Target className="h-4 w-4 text-green-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-sm text-green-900">Optimize Targeting</p>
                            <p className="text-xs text-green-700">
                              Add "Critical Care" as a keyword to improve relevance and reduce CPA.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <div className="flex items-start gap-2">
                          <Calendar className="h-4 w-4 text-yellow-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-sm text-yellow-900">Schedule Optimization</p>
                            <p className="text-xs text-yellow-700">
                              Run ads Tuesday-Thursday for 23% better performance in healthcare sector.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
