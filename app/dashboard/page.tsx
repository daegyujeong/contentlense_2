'use client'

import { TrendingUp, Users, BarChart3, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import StatCard from '@/components/ui/StatCard'
import SectorChart from '@/components/visualization/SectorChart'

export default function DashboardPage() {
  const statsData = [
    {
      title: '총 콘텐츠',
      value: '142',
      change: '+12%',
      changeType: 'positive' as const,
      progress: 75,
      color: 'from-indigo-500 to-indigo-600',
      delay: 0
    },
    {
      title: '이번 주 활동',
      value: '28',
      change: '+8%',
      changeType: 'positive' as const,
      progress: 68,
      color: 'from-purple-500 to-purple-600',
      delay: 0.1
    },
    {
      title: '평균 참여율',
      value: '8.4%',
      change: '+2.1%',
      changeType: 'positive' as const,
      progress: 84,
      color: 'from-pink-500 to-pink-600',
      delay: 0.2
    },
    {
      title: '활동 점수',
      value: '9.2',
      change: '-0.3%',
      changeType: 'negative' as const,
      progress: 92,
      color: 'from-orange-500 to-orange-600',
      delay: 0.3
    }
  ]

  const recentActivity = [
    {
      platform: 'Notion',
      title: 'Next.js 14 마이그레이션 가이드',
      type: 'Page',
      time: '2시간 전',
      engagement: 24,
      status: 'trending'
    },
    {
      platform: 'Threads',
      title: 'React 19의 새로운 기능들에 대한 간단한 정리',
      type: 'Post',
      time: '4시간 전',
      engagement: 18,
      status: 'normal'
    },
    {
      platform: 'Notion',
      title: '프론트엔드 성능 최적화 체크리스트',
      type: 'Database',
      time: '1일 전',
      engagement: 42,
      status: 'trending'
    },
    {
      platform: 'Threads',
      title: 'TypeScript 5.3 업데이트 소식',
      type: 'Post',
      time: '2일 전',
      engagement: 15,
      status: 'normal'
    }
  ]

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'Notion': return 'bg-gray-600'
      case 'Threads': return 'bg-blue-600'
      default: return 'bg-gray-600'
    }
  }

  const getStatusIcon = (status: string) => {
    return status === 'trending' ? (
      <ArrowUpRight className="w-4 h-4 text-green-400" />
    ) : (
      <ArrowDownRight className="w-4 h-4 text-gray-400" />
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">대시보드</h1>
          <p className="text-gray-400">콘텐츠 활동 현황을 한눈에 확인하세요</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            <BarChart3 className="w-4 h-4" />
            <span>상세 분석</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            changeType={stat.changeType}
            progress={stat.progress}
            color={stat.color}
            delay={stat.delay}
          />
        ))}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sector Chart */}
        <SectorChart />

        {/* Recent Activity */}
        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">최근 활동</h3>
            <button className="text-indigo-400 hover:text-indigo-300 text-sm">
              모두 보기
            </button>
          </div>

          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-2 ${getPlatformColor(activity.platform)}`}></div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs px-2 py-1 bg-gray-800 text-gray-300 rounded">
                      {activity.platform}
                    </span>
                    <span className="text-xs text-gray-500">{activity.type}</span>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                  
                  <h4 className="text-sm font-medium text-white truncate mb-2">
                    {activity.title}
                  </h4>
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-400">{activity.engagement}</span>
                    </div>
                    {getStatusIcon(activity.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">이번 주 총 활동</span>
              <span className="text-white font-medium">28개</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass p-6 rounded-xl border border-white/10">
        <h3 className="text-lg font-semibold text-white mb-4">빠른 작업</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="font-medium text-white">분석 보고서</div>
              <div className="text-sm text-gray-400">상세 성과 분석</div>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="font-medium text-white">플랫폼 연결</div>
              <div className="text-sm text-gray-400">새 플랫폼 추가</div>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
            <div className="w-10 h-10 bg-pink-600 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="font-medium text-white">동기화</div>
              <div className="text-sm text-gray-400">데이터 업데이트</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}