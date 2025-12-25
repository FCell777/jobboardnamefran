"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin } from "lucide-react"
import { useRouter } from "next/navigation"

export function JobSearchBar() {
  const [jobSearch, setJobSearch] = useState("")
  const [locationSearch, setLocationSearch] = useState("")
  const router = useRouter()

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (jobSearch) params.set("q", jobSearch)
    if (locationSearch) params.set("location", locationSearch)

    router.push(`/jobs?${params.toString()}`)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex flex-col md:flex-row gap-3 p-2 bg-background rounded-lg border shadow-lg">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <Input
            placeholder="Job title, keywords, or company"
            value={jobSearch}
            onChange={(e) => setJobSearch(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10 border-0 focus-visible:ring-0 text-lg"
          />
        </div>
        <div className="flex-1 relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <Input
            placeholder="Location"
            value={locationSearch}
            onChange={(e) => setLocationSearch(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10 border-0 focus-visible:ring-0 text-lg"
          />
        </div>
        <Button size="lg" className="px-8" onClick={handleSearch}>
          Search Jobs
        </Button>
      </div>
    </div>
  )
}
