"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertTriangle, Search, Users, Activity, Brain, Rocket, RefreshCw } from "lucide-react"
import { AstronautDetail } from "./astronaut-detail"
import { AlertSystem } from "./alert-system"
import { AlertNotificationContainer } from "./alert-notification"
import {
  fetchAstronauts,
  fetchAllAlerts,
  resolveAlert,
  dismissAlert,
  simulateRealTimeAlerts,
  type Astronaut,
  type Alert,
} from "@/lib/api"

export function AstronautDashboard() {
  const [selectedAstronaut, setSelectedAstronaut] = useState<Astronaut | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [astronauts, setAstronauts] = useState<Astronaut[]>([])
  const [allAlerts, setAllAlerts] = useState<Alert[]>([])
  const [notifications, setNotifications] = useState<Alert[]>([])
  const [loading, setLoading] = useState(true)
  const [showAlertSystem, setShowAlertSystem] = useState(false)

  // Load initial data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [astronautsData, alertsData] = await Promise.all([fetchAstronauts(), fetchAllAlerts()])
        setAstronauts(astronautsData)
        setAllAlerts(alertsData)
      } catch (error) {
        console.error("Failed to load data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Setup real-time alerts simulation
  useEffect(() => {
    const cleanup = simulateRealTimeAlerts((newAlert) => {
      setAllAlerts((prev) => [...prev, newAlert])
      setNotifications((prev) => [...prev, { ...newAlert, autoHide: true }])

      // Update astronaut alerts
      setAstronauts((prev) =>
        prev.map((astronaut) =>
          astronaut.id === newAlert.astronautId ? { ...astronaut, alerts: [...astronaut.alerts, newAlert] } : astronaut,
        ),
      )
    })

    return cleanup
  }, [])

  const handleResolveAlert = async (alertId: number) => {
    try {
      const success = await resolveAlert(alertId)
      if (success) {
        setAllAlerts((prev) => prev.map((alert) => (alert.id === alertId ? { ...alert, resolved: true } : alert)))
        setAstronauts((prev) =>
          prev.map((astronaut) => ({
            ...astronaut,
            alerts: astronaut.alerts.map((alert) => (alert.id === alertId ? { ...alert, resolved: true } : alert)),
          })),
        )
      }
    } catch (error) {
      console.error("Failed to resolve alert:", error)
    }
  }

  const handleDismissAlert = async (alertId: number) => {
    try {
      const success = await dismissAlert(alertId)
      if (success) {
        setAllAlerts((prev) => prev.filter((alert) => alert.id !== alertId))
        setAstronauts((prev) =>
          prev.map((astronaut) => ({
            ...astronaut,
            alerts: astronaut.alerts.filter((alert) => alert.id !== alertId),
          })),
        )
      }
    } catch (error) {
      console.error("Failed to dismiss alert:", error)
    }
  }

  const handleDismissNotification = (alertId: number) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== alertId))
  }

  const filteredAstronauts = astronauts.filter(
    (astronaut) =>
      astronaut.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      astronaut.mission.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalAstronauts = astronauts.length
  const activeAstronauts = astronauts.filter((a) => a.status === "Active").length
  const totalAlerts = allAlerts.filter((a) => !a.resolved).length
  const criticalAlerts = allAlerts.filter((a) => a.type === "critical" && !a.resolved).length

  if (selectedAstronaut) {
    return <AstronautDetail astronaut={selectedAstronaut} onBack={() => setSelectedAstronaut(null)} />
  }

  if (showAlertSystem) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAlertSystem(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ← Back to Dashboard
                </Button>
                <div className="h-6 w-px bg-border" />
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Alert Management</h1>
                  <p className="text-sm text-muted-foreground">Monitor and manage all system alerts</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-6 py-8">
          <AlertSystem alerts={allAlerts} onResolveAlert={handleResolveAlert} onDismissAlert={handleDismissAlert} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Alert Notifications */}
      <AlertNotificationContainer
        alerts={notifications}
        onDismiss={handleDismissNotification}
        onResolve={handleResolveAlert}
      />

      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20">
                <Rocket className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Mission Control</h1>
                <p className="text-sm text-muted-foreground">Astronaut Mental Health Monitoring</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAlertSystem(true)}
                className="text-primary border-primary/50 hover:bg-primary/10"
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                Alert System
              </Button>
              <Badge variant="outline" className="text-primary border-primary/50">
                Live Monitoring
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card/80 backdrop-blur-sm border-border/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Astronauts</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{totalAstronauts}</div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm border-border/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Missions</CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{activeAstronauts}</div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm border-border/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Alerts</CardTitle>
              <Brain className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{totalAlerts}</div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm border-border/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Critical Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{criticalAlerts}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Astronaut List */}
        <Card className="bg-card/80 backdrop-blur-sm border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl text-foreground">Astronaut Roster</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Monitor mental health status and alerts for all active personnel
                </CardDescription>
              </div>
              <div className="flex items-center gap-3">
                {loading && <RefreshCw className="h-4 w-4 animate-spin text-muted-foreground" />}
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search astronauts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-background/50 border-border/50"
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">
                <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Loading astronaut data...</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredAstronauts.map((astronaut) => (
                  <div
                    key={astronaut.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50 hover:bg-background/70 transition-colors cursor-pointer"
                    onClick={() => setSelectedAstronaut(astronaut)}
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={astronaut.avatar || "/placeholder.svg"}
                        alt={astronaut.name}
                        className="w-12 h-12 rounded-full border-2 border-primary/30"
                      />
                      <div>
                        <h3 className="font-semibold text-foreground">{astronaut.name}</h3>
                        <p className="text-sm text-muted-foreground">{astronaut.mission}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={astronaut.status === "Active" ? "default" : "secondary"} className="text-xs">
                            {astronaut.status}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            Mental Health: {astronaut.mentalHealthScore}%
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {astronaut.alerts.filter((a) => !a.resolved).length > 0 && (
                        <div className="flex items-center gap-2">
                          {astronaut.alerts.some((alert) => alert.type === "critical" && !alert.resolved) && (
                            <AlertTriangle className="h-5 w-5 text-destructive animate-pulse-glow" />
                          )}
                          {astronaut.alerts.some((alert) => alert.type === "warning" && !alert.resolved) && (
                            <AlertTriangle className="h-5 w-5 text-yellow-500" />
                          )}
                          <Badge variant="outline" className="text-xs">
                            {astronaut.alerts.filter((a) => !a.resolved).length} alert
                            {astronaut.alerts.filter((a) => !a.resolved).length !== 1 ? "s" : ""}
                          </Badge>
                        </div>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:text-primary-foreground hover:bg-primary/20"
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
