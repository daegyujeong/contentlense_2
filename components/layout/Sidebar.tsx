
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  BarChart3, 
  TrendingUp, 
  Settings, 
  Calendar,
  Filter,
  Palette,
  Database,
  MessageSquare,
  ChevronDown,
  ChevronRight
} from 'lucide-react'

interface SidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all')
  const [selectedPeriod, setSelectedPeriod] = useState<string>('week')
  const [expandedSection, setExpandedSection] = useState<string>('analytics')

  const platforms = [
    { id: 'all', name: '전체', icon: Database, color: 'text-gray-400' },
    { id: 'notion', name: 'Notion', icon: Database, color: 'text-gray-300' },
    { id: 'threads', name: 'Threads', icon: MessageSquare, color: 'text-blue-400' },
  ]

  const periods = [
    { id: 'day', name: '일간' },
    { id: 'week', name: '주간' },
    { id: 'month', name: '월간' },
  ]

  const sectors = [
    { name: 'Technology', color: 'bg-indigo-500', count: 24 },
    { name: 'Design', color: 'bg-purple-500', count: 18 },
    { name: 'Marketing', color: 'bg-pink-500', count: 12 },
    { name: 'Business', color: 'bg-orange-500', count: 8 },
  ]

  const menuItems = [
    { 
      id: 'analytics', 
      name: '분석', 
      icon: BarChart3,
      items: [
        { name: '대시보드', href: '/dashboard' },
        { name: '상세 분석', href: '/dashboard/analytics' },
        { name: '성과 리포트', href: '/dashboard/reports' }
      ]
    },
    { 
      id: 'content', 
      name: '콘텐츠', 
      icon: TrendingUp,
      items: [
        { name: '전체 콘텐츠', href: '/content' },
        { name: '인기 콘텐츠', href: '/content/popular' },
        { name: '최근 활동', href: '/content/recent' }
      ]
    },
    { 
      id: 'platforms', 
      name: '플랫폼', 
      icon: Settings,
      items: [
        { name: '연결 관리', href: '/platforms' },
        { name: '동기화 설정', href: '/platforms/sync' }
      ]
    }
  ]

  return (
    <aside className={`
      glass w-64 min-h-screen border-r border-white/10 p-4 space-y-6 transition-all duration-300
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      lg:translate-x-0 fixed lg:static z-40
    `}>
      {/* Platform Filter */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">플랫폼</h3>
        <div className="space-y-1">
          {platforms.map((platform) => {
            const IconComponent = platform.icon
            return (
              <button
                key={platform.id}
                onClick={() => setSelectedPlatform(platform.id)}
                className={`
                  w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-all
                  ${selectedPlatform === platform.id 
                    ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <IconComponent className={`w-4 h-4 ${platform.color}`} />
                <span>{platform.name}</span>
                {platform.id === 'notion' && (
                  <span className="ml-auto w-2 h-2 bg-green-500 rounded-full"></span>
                )}
                {platform.id === 'threads' && (
                  <span className="ml-auto w-2 h-2 bg-blue-500 rounded-full"></span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Period Filter */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">기간</h3>
        <div className="grid grid-cols-3 gap-1">
          {periods.map((period) => (
            <button
              key={period.id}
              onClick={() => setSelectedPeriod(period.id)}
              className={`
                px-3 py-1.5 rounded-md text-xs font-medium transition-all
                ${selectedPeriod === period.id 
                  ? 'bg-indigo-500 text-white' 
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }
              `}
            >
              {period.name}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">메뉴</h3>
        {menuItems.map((item) => {
          const IconComponent = item.icon
          const isExpanded = expandedSection === item.id
          
          return (
            <div key={item.id}>
              <button
                onClick={() => setExpandedSection(isExpanded ? '' : item.id)}
                className="w-full flex items-center justify-between px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
              >
                <div className="flex items-center space-x-3">
                  <IconComponent className="w-4 h-4" />
                  <span className="text-sm">{item.name}</span>
                </div>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
              
              {isExpanded && (
                <div className="mt-1 ml-4 space-y-1">
                  {item.items.map((subItem) => (
                    <Link
                      key={subItem.href}
                      href={subItem.href}
                      className="block px-3 py-1.5 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-all"
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* Sector Filter */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Palette className="w-4 h-4 text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">섹터</h3>
        </div>
        <div className="space-y-2">
          {sectors.map((sector) => (
            <div key={sector.name} className="flex items-center justify-between px-3 py-2 hover:bg-white/5 rounded-lg transition-all cursor-pointer group">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${sector.color}`}></div>
                <span className="text-sm text-gray-300 group-hover:text-white">{sector.name}</span>
              </div>
              <span className="text-xs text-gray-500">{sector.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="glass border border-white/10 p-4 rounded-lg space-y-3">
        <h3 className="text-sm font-semibold text-gray-400">이번 주 요약</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-xs text-gray-400">총 콘텐츠</span>
            <span className="text-xs text-white font-medium">62</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-gray-400">총 참여도</span>
            <span className="text-xs text-green-400 font-medium">+12%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-gray-400">활동 점수</span>
            <span className="text-xs text-indigo-400 font-medium">8.2</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
