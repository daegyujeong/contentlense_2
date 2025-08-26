'use client'

import { useState } from 'react'
import { Check, X, Settings, RefreshCw, Database, MessageSquare, Linkedin, Edit } from 'lucide-react'
import Header from '@/components/layout/Header'
import FlickeringGrid from '@/components/effects/FlickeringGrid'

interface PlatformStats {
  pages?: number
  databases?: number
  posts?: number
  replies?: number
  articles?: number
  lastActivity: string | null
}

interface Platform {
  id: string
  name: string
  icon: any
  connected: boolean
  status: string
  lastSync: string | null
  apiKey: string | null
  color: string
  bgColor: string
  stats: PlatformStats
}

export default function PlatformsPage() {
  const [platforms, setPlatforms] = useState<Platform[]>([
    {
      id: 'notion',
      name: 'Notion',
      icon: Database,
      connected: true,
      status: 'active',
      lastSync: '2분 전',
      apiKey: 'ntn_***...***abc',
      color: 'text-gray-300',
      bgColor: 'bg-gray-600',
      stats: {
        pages: 42,
        databases: 8,
        lastActivity: '1시간 전'
      }
    },
    {
      id: 'threads',
      name: 'Threads',
      icon: MessageSquare,
      connected: true,
      status: 'active',
      lastSync: '5분 전',
      apiKey: 'thr_***...***xyz',
      color: 'text-blue-400',
      bgColor: 'bg-blue-600',
      stats: {
        posts: 28,
        replies: 15,
        lastActivity: '30분 전'
      }
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: Linkedin,
      connected: false,
      status: 'inactive',
      lastSync: null,
      apiKey: null,
      color: 'text-blue-300',
      bgColor: 'bg-blue-700',
      stats: {
        posts: 0,
        articles: 0,
        lastActivity: null
      }
    }
  ])

  const [showApiModal, setShowApiModal] = useState<string | null>(null)
  const [apiKey, setApiKey] = useState('')

  const handleConnect = (platformId: string) => {
    if (platformId === 'linkedin') {
      // For LinkedIn, simulate OAuth flow
      setPlatforms(platforms.map(p => 
        p.id === platformId 
          ? { ...p, connected: true, status: 'active', lastSync: '방금 전' }
          : p
      ))
    } else {
      setShowApiModal(platformId)
    }
  }

  const handleDisconnect = (platformId: string) => {
    setPlatforms(platforms.map(p => 
      p.id === platformId 
        ? { ...p, connected: false, status: 'inactive', lastSync: null, apiKey: null }
        : p
    ))
  }

  const handleSaveApiKey = () => {
    if (showApiModal && apiKey.trim()) {
      setPlatforms(platforms.map(p => 
        p.id === showApiModal 
          ? { ...p, connected: true, status: 'active', lastSync: '방금 전', apiKey: apiKey }
          : p
      ))
      setShowApiModal(null)
      setApiKey('')
    }
  }

  const handleSync = (platformId: string) => {
    setPlatforms(platforms.map(p => 
      p.id === platformId 
        ? { ...p, lastSync: '방금 전' }
        : p
    ))
  }

  return (
    <div className="relative min-h-screen">
      <FlickeringGrid />
      <Header />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 pt-24">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">플랫폼 관리</h1>
          <p className="text-gray-400">콘텐츠 플랫폼을 연결하고 관리하세요</p>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platforms.map((platform) => {
            const IconComponent = platform.icon
            return (
              <div key={platform.id} className="glass p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 ${platform.bgColor} rounded-lg flex items-center justify-center`}>
                      <IconComponent className={`w-6 h-6 ${platform.color}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{platform.name}</h3>
                      <div className="flex items-center space-x-2">
                        {platform.connected ? (
                          <>
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-sm text-green-400">연결됨</span>
                          </>
                        ) : (
                          <>
                            <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                            <span className="text-sm text-gray-400">연결 안됨</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {platform.connected && (
                    <button 
                      onClick={() => handleSync(platform.id)}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      title="동기화"
                    >
                      <RefreshCw className="w-4 h-4 text-gray-400" />
                    </button>
                  )}
                </div>

                {/* Stats */}
                {platform.connected && (
                  <div className="mb-6 space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(platform.stats)
                        .filter(([key, value]) => key !== 'lastActivity' && value !== undefined)
                        .map(([key, value]) => (
                          <div key={key} className="text-center">
                            <div className="text-lg font-semibold text-white">{value}</div>
                            <div className="text-xs text-gray-400 capitalize">{key}</div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {/* Connection Info */}
                {platform.connected && (
                  <div className="mb-6 p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">마지막 동기화</span>
                      <span className="text-sm text-white">{platform.lastSync}</span>
                    </div>
                    {platform.apiKey && (
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-gray-400">API 키</span>
                        <span className="text-sm text-white font-mono">{platform.apiKey}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="flex space-x-2">
                  {platform.connected ? (
                    <>
                      <button
                        onClick={() => handleDisconnect(platform.id)}
                        className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                      >
                        연결 해제
                      </button>
                      <button
                        onClick={() => setShowApiModal(platform.id)}
                        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                      >
                        <Settings className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleConnect(platform.id)}
                      className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                    >
                      연결하기
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Global Actions */}
        <div className="mt-8 glass p-6 rounded-xl border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">전체 동기화</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400">모든 연결된 플랫폼의 데이터를 동기화합니다</p>
              <p className="text-sm text-gray-500 mt-1">마지막 전체 동기화: 1시간 전</p>
            </div>
            <button 
              onClick={() => platforms.forEach(p => p.connected && handleSync(p.id))}
              className="flex items-center space-x-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>전체 동기화</span>
            </button>
          </div>
        </div>
      </div>

      {/* API Key Modal */}
      {showApiModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass max-w-md w-full p-6 rounded-xl border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-4">
              {platforms.find(p => p.id === showApiModal)?.name} API 키 설정
            </h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                API 키
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                placeholder="API 키를 입력하세요"
              />
              <p className="text-sm text-gray-400 mt-2">
                API 키는 암호화되어 안전하게 저장됩니다
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowApiModal(null)}
                className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
              >
                취소
              </button>
              <button
                onClick={handleSaveApiKey}
                disabled={!apiKey.trim()}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                  apiKey.trim()
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                }`}
              >
                저장
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}