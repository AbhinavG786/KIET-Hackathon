// Mock API functions for astronaut data
export interface Alert {
  id: number
  type: "critical" | "warning" | "info"
  message: string
  timestamp: string
  severity: "high" | "medium" | "low"
  astronautId: number
  astronautName: string
  resolved?: boolean
}

export interface Astronaut {
  id: number
  name: string
  mission: string
  status: string
  mentalHealthScore: number
  alerts: Alert[]
  lastCheckIn: string
  avatar: string
  vitals?: {
    heartRate: number
    sleepQuality: number
    stressLevel: string
    // socialInteraction: number
  }
  recentActivities?: Array<{
    time: string
    activity: string
    type: "positive" | "warning" | "neutral"
  }>
}

// Mock data
const mockAstronauts: Astronaut[] = [
  {
    id: 1,
    name: "Abhinav Gupta",
    mission: "Lazarus Missions",
    status: "Active",
    mentalHealthScore: 65,
    alerts: [
      {
        id: 1,
        type: "warning",
        message: "Elevated stress levels detected. Astronaut seems distraught ",
        timestamp: "2024-01-15T10:30:00Z",
        severity: "medium",
        astronautId: 1,
        astronautName: "Abhinav Gupta",
      },
      {
        id: 2,
        type: "info",
        message: "Recommended meditation session completed successfully",
        timestamp: "2024-01-15T08:00:00Z",
        severity: "low",
        astronautId: 1,
        astronautName: "Abhinav Gupta",
      },
    ],
    lastCheckIn: "2024-01-15T12:00:00Z",
    avatar: "/male-astronaut-portrait.jpg",
    vitals: {
      heartRate: 72,
      sleepQuality: 55,
      stressLevel: "Medium",
    },
    recentActivities: [
      { time: "2 hours ago", activity: "Completed daily wellness check-in", type: "positive" },
      { time: "4 hours ago", activity: "Participated in team video call", type: "positive" },
      { time: "6 hours ago", activity: "Missed scheduled meditation session", type: "warning" },
      { time: "8 hours ago", activity: "Sleep cycle analysis completed", type: "neutral" },
    ],
  },
  // {
  //   id: 2,
  //   name: "Dr. Marcus Rodriguez",
  //   mission: "Mars Preparation Program",
  //   status: "Training",
  //   mentalHealthScore: 92,
  //   alerts: [],
  //   lastCheckIn: "2024-01-15T11:45:00Z",
  //   avatar: "/male-astronaut-portrait.jpg",
  //   vitals: {
  //     heartRate: 68,
  //     sleepQuality: 92,
  //     stressLevel: "Low",
  //     socialInteraction: 88,
  //   },
  //   recentActivities: [
  //     { time: "1 hour ago", activity: "Completed psychological evaluation", type: "positive" },
  //     { time: "3 hours ago", activity: "Finished simulation training", type: "positive" },
  //     { time: "5 hours ago", activity: "Team building exercise", type: "positive" },
  //     { time: "7 hours ago", activity: "Morning fitness routine", type: "positive" },
  //   ],
  // },
  // {
  //   id: 3,
  //   name: "Captain Elena Volkov",
  //   mission: "Lunar Gateway",
  //   status: "Active",
  //   mentalHealthScore: 78,
  //   alerts: [
  //     {
  //       id: 3,
  //       type: "critical",
  //       message: "Sleep pattern disruption detected - immediate intervention required",
  //       timestamp: "2024-01-15T09:15:00Z",
  //       severity: "high",
  //       astronautId: 3,
  //       astronautName: "Captain Elena Volkov",
  //     },
  //     {
  //       id: 4,
  //       type: "warning",
  //       message: "Social isolation indicators above threshold",
  //       timestamp: "2024-01-15T07:30:00Z",
  //       severity: "medium",
  //       astronautId: 3,
  //       astronautName: "Captain Elena Volkov",
  //     },
  //   ],
  //   lastCheckIn: "2024-01-15T10:20:00Z",
  //   avatar: "/female-astronaut-portrait.jpg",
  //   vitals: {
  //     heartRate: 78,
  //     sleepQuality: 65,
  //     stressLevel: "High",
  //     socialInteraction: 45,
  //   },
  //   recentActivities: [
  //     { time: "1 hour ago", activity: "Skipped team meeting", type: "warning" },
  //     { time: "3 hours ago", activity: "Irregular sleep pattern detected", type: "warning" },
  //     { time: "5 hours ago", activity: "Completed routine maintenance", type: "neutral" },
  //     { time: "7 hours ago", activity: "Declined social interaction", type: "warning" },
  //   ],
  // },
  // {
  //   id: 4,
  //   name: "Lt. Col. James Park",
  //   mission: "ISS Expedition 70",
  //   status: "Active",
  //   mentalHealthScore: 88,
  //   alerts: [
  //     {
  //       id: 5,
  //       type: "info",
  //       message: "Positive mood trend detected - excellent progress",
  //       timestamp: "2024-01-15T11:00:00Z",
  //       severity: "low",
  //       astronautId: 4,
  //       astronautName: "Lt. Col. James Park",
  //     },
  //   ],
  //   lastCheckIn: "2024-01-15T11:30:00Z",
  //   avatar: "/male-astronaut-portrait.jpg",
  //   vitals: {
  //     heartRate: 70,
  //     sleepQuality: 88,
  //     stressLevel: "Low",
  //     socialInteraction: 82,
  //   },
  //   recentActivities: [
  //     { time: "30 minutes ago", activity: "Completed mindfulness session", type: "positive" },
  //     { time: "2 hours ago", activity: "Successful experiment completion", type: "positive" },
  //     { time: "4 hours ago", activity: "Team collaboration session", type: "positive" },
  //     { time: "6 hours ago", activity: "Physical exercise routine", type: "positive" },
  //   ],
  // },
]

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// API functions
export async function fetchAstronauts(): Promise<Astronaut[]> {
  await delay(500) // Simulate network delay
  return mockAstronauts
}

export async function fetchAstronautById(id: number): Promise<Astronaut | null> {
  await delay(300)
  return mockAstronauts.find((astronaut) => astronaut.id === id) || null
}

export async function fetchAllAlerts(): Promise<Alert[]> {
  await delay(400)
  return mockAstronauts.flatMap((astronaut) =>
    astronaut.alerts.map((alert) => ({
      ...alert,
      astronautId: astronaut.id,
      astronautName: astronaut.name,
    })),
  )
}

export async function updateAstronautMentalHealthScore(id: number, score: number): Promise<boolean> {
  await delay(300)
  const astronaut = mockAstronauts.find((a) => a.id === id)
  if (astronaut) {
    astronaut.mentalHealthScore = score
    return true
  }
  return false
}

export async function resolveAlert(alertId: number): Promise<boolean> {
  await delay(200)
  for (const astronaut of mockAstronauts) {
    const alert = astronaut.alerts.find((a) => a.id === alertId)
    if (alert) {
      alert.resolved = true
      return true
    }
  }
  return false
}

export async function dismissAlert(alertId: number): Promise<boolean> {
  await delay(200)
  for (const astronaut of mockAstronauts) {
    const alertIndex = astronaut.alerts.findIndex((a) => a.id === alertId)
    if (alertIndex !== -1) {
      astronaut.alerts.splice(alertIndex, 1)
      return true
    }
  }
  return false
}

// Real-time simulation functions
export function simulateRealTimeAlerts(callback: (alert: Alert) => void) {
  // const alertMessages = [
  //   "Heart rate spike detected during exercise",
  //   "Stress levels elevated after communication delay",
  //   "Positive social interaction recorded",
  //   "Sleep quality improvement noted",
  //   "Recommended break from current task",
  //   "Team collaboration session completed successfully",
  // ]

  // const alertTypes: Array<"critical" | "warning" | "info"> = ["critical", "warning", "info"]
  // const severities: Array<"high" | "medium" | "low"> = ["high", "medium", "low"]

  // setInterval(() => {
  //   if (Math.random() < 0.3) {
  //     // 30% chance of new alert every 10 seconds
  //     const randomAstronaut = mockAstronauts[Math.floor(Math.random() * mockAstronauts.length)]
  //     const randomMessage = alertMessages[Math.floor(Math.random() * alertMessages.length)]
  //     const randomType = alertTypes[Math.floor(Math.random() * alertTypes.length)]
  //     const randomSeverity = severities[Math.floor(Math.random() * severities.length)]

  //     const newAlert: Alert = {
  //       id: Date.now(),
  //       type: randomType,
  //       message: randomMessage,
  //       timestamp: new Date().toISOString(),
  //       severity: randomSeverity,
  //       astronautId: randomAstronaut.id,
  //       astronautName: randomAstronaut.name,
  //     }

  //     callback(newAlert)
  //   }
  // }, 10000) // Check every 10 seconds
}
