"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Bell, X, CheckCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface AlertNotification {
  id: number
  type: "critical" | "warning" | "info"
  message: string
  astronautName: string
  timestamp: string
  autoHide?: boolean
}

interface AlertNotificationProps {
  alert: AlertNotification
  onDismiss: (id: number) => void
  onResolve?: (id: number) => void
}

export function AlertNotificationToast({ alert, onDismiss, onResolve }: AlertNotificationProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    if (alert.autoHide && alert.type !== "critical") {
      const timer = setTimeout(() => {
        setIsVisible(false)
        setTimeout(() => onDismiss(alert.id), 300)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [alert, onDismiss])

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "critical":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "info":
        return <Bell className="h-4 w-4 text-blue-500" />
      default:
        return <AlertTriangle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getAlertColors = (type: string) => {
    switch (type) {
      case "critical":
        return "border-destructive/50 bg-destructive/10"
      case "warning":
        return "border-yellow-500/50 bg-yellow-500/10"
      case "info":
        return "border-blue-500/50 bg-blue-500/10"
      default:
        return "border-border/50 bg-background/50"
    }
  }

  if (!isVisible) return null

  return (
    <Card
      className={`${getAlertColors(alert.type)} backdrop-blur-sm transition-all duration-300 ${
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"
      } ${alert.type === "critical" ? "animate-pulse-glow" : ""}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          {getAlertIcon(alert.type)}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="text-xs">
                {alert.type.toUpperCase()}
              </Badge>
              <span className="text-xs text-muted-foreground">{alert.astronautName}</span>
            </div>
            <p className="text-sm font-medium text-foreground">{alert.message}</p>
          </div>
          <div className="flex items-center gap-1">
            {onResolve && alert.type === "critical" && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onResolve(alert.id)}
                className="h-6 w-6 p-0 text-green-500 hover:text-green-600"
              >
                <CheckCircle className="h-3 w-3" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsVisible(false)
                setTimeout(() => onDismiss(alert.id), 300)
              }}
              className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface AlertNotificationContainerProps {
  alerts: AlertNotification[]
  onDismiss: (id: number) => void
  onResolve?: (id: number) => void
}

export function AlertNotificationContainer({ alerts, onDismiss, onResolve }: AlertNotificationContainerProps) {
  // return (
  //   <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
  //     {alerts.map((alert) => (
  //       <AlertNotificationToast key={alert.id} alert={alert} onDismiss={onDismiss} onResolve={onResolve} />
  //     ))}
  //   </div>
  // )
  return null
}
