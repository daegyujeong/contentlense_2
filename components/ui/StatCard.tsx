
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

