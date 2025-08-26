
// ===== /components/layout/Sidebar.tsx =====
import { useState } from 'react'

interface FilterProps {
    onFilterChange?: (filters: any) => void
}

export default function Sidebar({ onFilterChange }: FilterProps) {
    const [filters, setFilters] = useState({
        platforms: ['notion', 'threads'],
        period: '7days',
        sectors: []
    })

    return (
        <aside className="hidden lg:block w-64 min-h-screen bg-gray-900 border-r border-gray-800 pt-20 px-4">
            <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-wider text-gray-500 px-3">필터</h3>

                {/* Platform Filter */}
                <div className="glass p-4 rounded-lg">
                    <h4 className="font-medium mb-3">플랫폼</h4>
                    <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                defaultChecked
                                className="rounded text-indigo-500"
                                onChange={(e) => {
                                    const newFilters = { ...filters }
                                    if (e.target.checked) {
                                        newFilters.platforms.push('notion')
                                    } else {
                                        newFilters.platforms = newFilters.platforms.filter(p => p !== 'notion')
                                    }
                                    setFilters(newFilters)
                                    onFilterChange?.(newFilters)
                                }}
                            />
                            <span className="text-sm">Notion</span>
                        </label>
                        <label className="flex items-center space-x-2">
                            <input type="checkbox" defaultChecked className="rounded text-indigo-500" />
                            <span className="text-sm">Threads</span>
                        </label>
                    </div>
                </div>

                {/* Period Filter */}
                <div className="glass p-4 rounded-lg">
                    <h4 className="font-medium mb-3">기간</h4>
                    <select
                        className="w-full px-3 py-2 bg-gray-800 rounded-lg text-sm"
                        value={filters.period}
                        onChange={(e) => {
                            const newFilters = { ...filters, period: e.target.value }
                            setFilters(newFilters)
                            onFilterChange?.(newFilters)
                        }}
                    >
                        <option value="7days">지난 7일</option>
                        <option value="30days">지난 30일</option>
                        <option value="3months">지난 3개월</option>
                        <option value="all">전체</option>
                    </select>
                </div>

                {/* Sector Filter */}
                <div className="glass p-4 rounded-lg">
                    <h4 className="font-medium mb-3">섹터</h4>
                    <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                            <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                            <span className="text-sm">기술</span>
                        </label>
                        <label className="flex items-center space-x-2">
                            <span className="w-3 h-3 rounded-full bg-green-500"></span>
                            <span className="text-sm">디자인</span>
                        </label>
                        <label className="flex items-center space-x-2">
                            <span className="w-3 h-3 rounded-full bg-purple-500"></span>
                            <span className="text-sm">마케팅</span>
                        </label>
                    </div>
                </div>
            </div>
        </aside>
    )
}
