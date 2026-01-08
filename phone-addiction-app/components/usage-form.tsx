"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { MessageSquare, Tv, Briefcase, Plus } from "lucide-react"

interface UsageFormProps {
  onSubmit: (socialMedia: number, entertainment: number, productive: number) => void
}

export function UsageForm({ onSubmit }: UsageFormProps) {
  const [socialMedia, setSocialMedia] = useState(0)
  const [entertainment, setEntertainment] = useState(0)
  const [productive, setProductive] = useState(0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(socialMedia, entertainment, productive)
    setSocialMedia(0)
    setEntertainment(0)
    setProductive(0)
  }

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Log Today's Usage
        </CardTitle>
        <CardDescription>{today}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-chart-1/10 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4 text-chart-1" />
                  </div>
                  Social Media
                </Label>
                <span className="text-sm font-medium">{socialMedia}h</span>
              </div>
              <Slider
                value={[socialMedia]}
                onValueChange={([value]) => setSocialMedia(value)}
                max={12}
                step={0.5}
                className="[&>span:first-child]:bg-chart-1/20 [&_[role=slider]]:bg-chart-1"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-chart-2/10 flex items-center justify-center">
                    <Tv className="w-4 h-4 text-chart-2" />
                  </div>
                  Entertainment
                </Label>
                <span className="text-sm font-medium">{entertainment}h</span>
              </div>
              <Slider
                value={[entertainment]}
                onValueChange={([value]) => setEntertainment(value)}
                max={12}
                step={0.5}
                className="[&>span:first-child]:bg-chart-2/20 [&_[role=slider]]:bg-chart-2"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-chart-3/10 flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-chart-3" />
                  </div>
                  Productive
                </Label>
                <span className="text-sm font-medium">{productive}h</span>
              </div>
              <Slider
                value={[productive]}
                onValueChange={([value]) => setProductive(value)}
                max={12}
                step={0.5}
                className="[&>span:first-child]:bg-chart-3/20 [&_[role=slider]]:bg-chart-3"
              />
            </div>
          </div>

          <Button type="submit" className="w-full">
            Save Today's Log
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
