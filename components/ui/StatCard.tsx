
// ===== /components/ui/StatCard.tsx =====
interface StatCardProps {
    title: string
    value: string | number
    change?: string
    changeType?: 'positive' | 'negative' | 'neutral'
    progress?: number
    color?: string
    delay?: number
}

export default function StatCard({
    title,
    value,
    change,
    changeType = 'positive',
    progress = 75,
    color = 'from-indigo-500 to-purple-600',
    delay = 0
}: StatCardProps) {
    const changeColors = {
        positive: 'text-green-500',
        negative: 'text-red-500',
        neutral: 'text-gray-400'
    }

    return (
        <div
            className="glass p-6 rounded-xl data-pulse"
            style={{ animationDelay: `${delay}s` }}
        >
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-gray-400 text-sm">{title}</p>
                    <p className="text-2xl font-bold">{value}</p>
                </div>
                {change && (
                    <span className={`text-sm ${changeColors[changeType]}`}>
                        {change}
                    </span>
                )}
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                    className={`h-full bg-gradient-to-r ${color}`}
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    )
}

// ===== /app/page.tsx =====
import Link from 'next/link'
import { ArrowRight, BarChart3, Palette, Zap } from 'lucide-react'

export default function LandingPage() {
    return (
        <section className="min-h-screen flex items-center justify-center px-4">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                    <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                        콘텐츠 활동을 한눈에
                    </span>
                </h1>
                <p className="text-xl text-gray-400 mb-8">
                    Notion, Threads 등 다양한 플랫폼의 활동을 실시간으로 분석하고 시각화합니다
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/auth/login"
                        className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
                    >
                        시작하기
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                    <Link
                        href="/dashboard"
                        className="inline-flex items-center px-8 py-3 glass rounded-lg font-medium hover:bg-gray-800 transition-all"
                    >
                        데모 보기
                    </Link>
                </div>

                {/* Feature Cards */}
                <div className="grid md:grid-cols-3 gap-6 mt-16">
                    <div className="glass p-6 rounded-xl hover:border-indigo-500/50 border border-transparent transition-all">
                        <BarChart3 className="h-12 w-12 mx-auto mb-4 text-indigo-500" />
                        <h3 className="font-semibold mb-2">실시간 분석</h3>
                        <p className="text-sm text-gray-400">
                            콘텐츠 성과를 실시간으로 추적하고 분석합니다
                        </p>
                    </div>

                    <div className="glass p-6 rounded-xl hover:border-indigo-500/50 border border-transparent transition-all">
                        <Palette className="h-12 w-12 mx-auto mb-4 text-purple-500" />
                        <h3 className="font-semibold mb-2">AI 분류</h3>
                        <p className="text-sm text-gray-400">
                            콘텐츠를 자동으로 분류하고 태그를 생성합니다
                        </p>
                    </div>

                    <div className="glass p-6 rounded-xl hover:border-indigo-500/50 border border-transparent transition-all">
                        <Zap className="h-12 w-12 mx-auto mb-4 text-pink-500" />
                        <h3 className="font-semibold mb-2">시각화</h3>
                        <p className="text-sm text-gray-400">
                            데이터를 아름답고 직관적으로 시각화합니다
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}