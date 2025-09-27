"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  AlertTriangle,
  Clock,
  Brain,
  Heart,
  Activity,
  Calendar,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react"
import { format } from "date-fns"
import type { Astronaut } from "@/lib/api"

interface AstronautDetailProps {
  astronaut: Astronaut
  onBack: () => void
}

export function AstronautDetail({ astronaut, onBack }: AstronautDetailProps) {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case "critical":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "info":
        return <AlertTriangle className="h-4 w-4 text-blue-500" />
      default:
        return <AlertTriangle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getAlertBadgeVariant = (type: string) => {
    switch (type) {
      case "critical":
        return "destructive"
      case "warning":
        return "secondary"
      case "info":
        return "outline"
      default:
        return "outline"
    }
  }

  const getHealthScoreColor = (score: number) => {
    if (score >= 90) return "text-green-500"
    if (score >= 80) return "text-yellow-500"
    if (score >= 70) return "text-orange-500"
    return "text-destructive"
  }

  const getHealthTrend = (score: number) => {
    if (score >= 85) return { icon: TrendingUp, color: "text-green-500", text: "Improving" }
    if (score >= 75) return { icon: Minus, color: "text-yellow-500", text: "Stable" }
    return { icon: TrendingDown, color: "text-destructive", text: "Declining" }
  }

  const healthTrend = getHealthTrend(astronaut.mentalHealthScore)

  // Use provided vitals or defaults
  const vitalSigns = astronaut.vitals || {
    heartRate: 72,
    sleepQuality: 55,
    stressLevel: astronaut.mentalHealthScore > 80 ? "Low" : astronaut.mentalHealthScore > 70 ? "Medium" : "High",
    socialInteraction: 78,
  }

  const recentActivities = astronaut.recentActivities || [
    { time: "2 hours ago", activity: "Completed daily wellness check-in", type: "positive" as const },
    { time: "4 hours ago", activity: "Participated in team video call", type: "positive" as const },
    { time: "6 hours ago", activity: "Missed scheduled meditation session", type: "warning" as const },
    { time: "8 hours ago", activity: "Sleep cycle analysis completed", type: "neutral" as const },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack} className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="h-6 w-px bg-border" />
            <div>
              <h1 className="text-xl font-semibold text-foreground">Astronaut Profile</h1>
              <p className="text-sm text-muted-foreground">Mental Health Monitoring Details</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Astronaut Profile Header */}
        <Card className="bg-card/80 backdrop-blur-sm border-border/50 mb-8">
          <CardContent className="pt-6">
            <div className="flex items-start gap-6">
              <img
                src={astronaut.avatar || "/placeholder.svg"}
                alt={astronaut.name}
                className="w-24 h-24 rounded-full border-4 border-primary/30"
              />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-3xl font-bold text-foreground">{astronaut.name}</h2>
                  <Badge variant={astronaut.status === "Active" ? "default" : "secondary"} className="text-sm">
                    {astronaut.status}
                  </Badge>
                </div>
                <p className="text-lg text-muted-foreground mb-4">{astronaut.mission}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-muted-foreground">Mental Health Score</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-2xl font-bold ${getHealthScoreColor(astronaut.mentalHealthScore)}`}>
                        {astronaut.mentalHealthScore}%
                      </span>
                      <div className="flex items-center gap-1">
                        <healthTrend.icon className={`h-4 w-4 ${healthTrend.color}`} />
                        <span className={`text-sm ${healthTrend.color}`}>{healthTrend.text}</span>
                      </div>
                    </div>
                    <Progress value={astronaut.mentalHealthScore} className="mt-2 h-2" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-muted-foreground">Last Check-in</span>
                    </div>
                    <p className="text-lg font-semibold text-foreground">
                      {format(new Date(astronaut.lastCheckIn), "MMM dd, HH:mm")}
                    </p>
                    <p className="text-sm text-muted-foreground">{format(new Date(astronaut.lastCheckIn), "yyyy")}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-muted-foreground">Active Alerts</span>
                    </div>
                    <p className="text-lg font-semibold text-foreground">
                      {astronaut.alerts.filter((a) => !a.resolved).length} Alert
                      {astronaut.alerts.filter((a) => !a.resolved).length !== 1 ? "s" : ""}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {astronaut.alerts.filter((a) => a.type === "critical" && !a.resolved).length} Critical
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Alerts Section */}
          <Card className="bg-card/80 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <AlertTriangle className="h-5 w-5 text-primary" />
                Mental Health Alerts
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Current alerts and recommendations for {astronaut.name}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {astronaut.alerts.filter((a) => !a.resolved).length === 0 ? (
                <div className="text-center py-8">
                  <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">No active alerts</p>
                  <p className="text-sm text-muted-foreground">Mental health status is stable</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {astronaut.alerts
                    .filter((a) => !a.resolved)
                    .map((alert) => (
                      <div
                        key={alert.id}
                        className="flex items-start gap-3 p-4 rounded-lg bg-background/50 border border-border/50"
                      >
                        {getAlertIcon(alert.type)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant={getAlertBadgeVariant(alert.type)} className="text-xs">
                              {alert.type.toUpperCase()}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {format(new Date(alert.timestamp), "MMM dd, HH:mm")}
                            </span>
                          </div>
                          <p className="text-sm text-foreground font-medium">{alert.message}</p>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Vital Signs */}
          <Card className="bg-card/80 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Activity className="h-5 w-5 text-primary" />
                Vital Signs & Metrics
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Current physiological and psychological indicators
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4 text-red-500" />
                    <span className="text-sm font-medium text-foreground">Heart Rate</span>
                  </div>
                  <span className="text-lg font-semibold text-foreground">{vitalSigns.heartRate} BPM</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-medium text-foreground">Sleep Quality</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">{vitalSigns.sleepQuality}%</span>
                  </div>
                  <Progress value={vitalSigns.sleepQuality} className="h-2" />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Brain className="h-4 w-4 text-purple-500" />
                    <span className="text-sm font-medium text-foreground">Stress Level</span>
                  </div>
                  <Badge
                    variant={
                      vitalSigns.stressLevel === "Low"
                        ? "default"
                        : vitalSigns.stressLevel === "Medium"
                          ? "secondary"
                          : "destructive"
                    }
                    className="text-xs"
                  >
                    {vitalSigns.stressLevel}
                  </Badge>
                </div>

                {/* <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-green-500" />
                      <span className="text-sm font-medium text-foreground">Social Interaction</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">{vitalSigns.socialInteraction}%</span>
                  </div>
                  <Progress value={vitalSigns.socialInteraction} className="h-2" />
                </div> */}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-card/80 backdrop-blur-sm border-border/50 lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Calendar className="h-5 w-5 text-primary" />
                Recent Activities
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Timeline of recent wellness activities and check-ins
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4 p-3 rounded-lg bg-background/30">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === "positive"
                          ? "bg-green-500"
                          : activity.type === "warning"
                            ? "bg-yellow-500"
                            : "bg-muted-foreground"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{activity.activity}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
