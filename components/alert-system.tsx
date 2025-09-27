"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Bell, BellOff, CheckCircle, Clock, Filter, X } from "lucide-react"
import { format } from "date-fns"

interface Alert {
  id: number
  type: "critical" | "warning" | "info"
  message: string
  timestamp: string
  severity: "high" | "medium" | "low"
  astronautId: number
  astronautName: string
  resolved?: boolean
}

interface AlertSystemProps {
  alerts: Alert[]
  onResolveAlert?: (alertId: number) => void
  onDismissAlert?: (alertId: number) => void
}

export function AlertSystem({ alerts, onResolveAlert, onDismissAlert }: AlertSystemProps) {
  const [filter, setFilter] = useState<"all" | "critical" | "warning" | "info">("all")
  const [showResolved, setShowResolved] = useState(false)

  const filteredAlerts = alerts.filter((alert) => {
    if (!showResolved && alert.resolved) return false
    if (filter === "all") return true
    return alert.type === filter
  })

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "critical":
        return <AlertTriangle className="h-4 w-4 text-destructive animate-pulse" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "info":
        return <Bell className="h-4 w-4 text-blue-500" />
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

  const getAlertPriority = (type: string) => {
    switch (type) {
      case "critical":
        return 1
      case "warning":
        return 2
      case "info":
        return 3
      default:
        return 4
    }
  }

  const sortedAlerts = filteredAlerts.sort((a, b) => {
    // Sort by priority first, then by timestamp
    const priorityDiff = getAlertPriority(a.type) - getAlertPriority(b.type)
    if (priorityDiff !== 0) return priorityDiff
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  })

  const criticalCount = alerts.filter((a) => a.type === "critical" && !a.resolved).length
  const warningCount = alerts.filter((a) => a.type === "warning" && !a.resolved).length
  const infoCount = alerts.filter((a) => a.type === "info" && !a.resolved).length

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Bell className="h-5 w-5 text-primary" />
              Alert Management System
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Monitor and manage mental health alerts across all missions
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={showResolved ? "default" : "outline"}
              size="sm"
              onClick={() => setShowResolved(!showResolved)}
              className="text-xs"
            >
              {showResolved ? <BellOff className="h-3 w-3 mr-1" /> : <Bell className="h-3 w-3 mr-1" />}
              {showResolved ? "Hide Resolved" : "Show Resolved"}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Alert Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted/50">
              <AlertTriangle className="h-4 w-4 text-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Total Active</p>
              <p className="text-lg font-bold text-foreground">{alerts.filter((a) => !a.resolved).length}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-destructive/20">
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Critical</p>
              <p className="text-lg font-bold text-destructive">{criticalCount}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-500/20">
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Warning</p>
              <p className="text-lg font-bold text-yellow-500">{warningCount}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500/20">
              <Bell className="h-4 w-4 text-blue-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Info</p>
              <p className="text-lg font-bold text-blue-500">{infoCount}</p>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-2 mb-6">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground mr-2">Filter:</span>
          {(["all", "critical", "warning", "info"] as const).map((filterType) => (
            <Button
              key={filterType}
              variant={filter === filterType ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(filterType)}
              className="text-xs capitalize"
            >
              {filterType}
            </Button>
          ))}
        </div>

        {/* Alerts List */}
        <div className="space-y-3">
          {sortedAlerts.length === 0 ? (
            <div className="text-center py-8">
              <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No alerts to display</p>
              <p className="text-sm text-muted-foreground">
                {filter !== "all" ? `No ${filter} alerts found` : "All systems are operating normally"}
              </p>
            </div>
          ) : (
            sortedAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`flex items-start gap-4 p-4 rounded-lg border transition-all ${
                  alert.resolved
                    ? "bg-background/30 border-border/30 opacity-60"
                    : "bg-background/50 border-border/50 hover:bg-background/70"
                } ${alert.type === "critical" && !alert.resolved ? "animate-pulse-glow" : ""}`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {alert.resolved ? <CheckCircle className="h-4 w-4 text-green-500" /> : getAlertIcon(alert.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={alert.resolved ? "outline" : getAlertBadgeVariant(alert.type)} className="text-xs">
                      {alert.resolved ? "RESOLVED" : alert.type.toUpperCase()}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{alert.astronautName}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {format(new Date(alert.timestamp), "MMM dd, HH:mm")}
                    </div>
                  </div>

                  <p className="text-sm text-foreground font-medium mb-1">{alert.message}</p>

                  {alert.severity && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <span>Severity:</span>
                      <Badge variant="outline" className="text-xs">
                        {alert.severity}
                      </Badge>
                    </div>
                  )}
                </div>

                {!alert.resolved && (
                  <div className="flex items-center gap-2">
                    {onResolveAlert && (
                      <Button variant="outline" size="sm" onClick={() => onResolveAlert(alert.id)} className="text-xs">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Resolve
                      </Button>
                    )}
                    {onDismissAlert && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDismissAlert(alert.id)}
                        className="text-xs text-muted-foreground hover:text-foreground"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
