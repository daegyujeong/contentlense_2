export interface Platform {
  id: string
  name: string
  type: 'notion' | 'threads' | 'linkedin' | 'medium' | 'twitter'
  connected: boolean
  lastSync?: Date
  apiKey?: string
  accessToken?: string
}

export interface Content {
  id: string
  title: string
  type: 'page' | 'post' | 'article' | 'thread'
  platform: string
  content: string
  publishedAt: Date
  metrics: ContentMetrics
  tags: string[]
  sector?: string
}

export interface ContentMetrics {
  views: number
  likes: number
  comments: number
  shares: number
  engagementRate: number
}

export interface AnalyticsData {
  totalContent: number
  totalEngagement: number
  averageEngagementRate: number
  topSectors: SectorData[]
  activityTimeline: TimelineData[]
  performanceMetrics: PerformanceMetrics
}

export interface SectorData {
  sector: string
  count: number
  percentage: number
  color: string
}

export interface TimelineData {
  date: string
  value: number
  engagement: number
}

export interface PerformanceMetrics {
  contentVelocity: number
  growthRate: number
  peakHours: number[]
  bestPerformingContent: Content[]
}