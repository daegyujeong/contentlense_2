
'use client'

import { useEffect, useRef, useState } from 'react'

interface SectorData {
    name: string
    value: number
    color: string
}

interface SectorChartProps {
    data?: SectorData[]
    className?: string
}

export default function SectorChart({ data, className = '' }: SectorChartProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [hoveredSector, setHoveredSector] = useState<number | null>(null)

    const defaultData: SectorData[] = [
        { name: 'Technology', value: 42, color: '#6366f1' },
        { name: 'Design', value: 28, color: '#a855f7' },
        { name: 'Marketing', value: 20, color: '#ec4899' },
        { name: 'Business', value: 10, color: '#f59e0b' }
    ]

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        const sectors = data || defaultData
        const centerX = canvas.width / 2
        const centerY = canvas.height / 2
        const radius = Math.min(centerX, centerY) - 60

        let currentAngle = -Math.PI / 2
        const total = sectors.reduce((sum, sector) => sum + sector.value, 0)

        // Draw sectors
        sectors.forEach((sector, index) => {
            const angle = (sector.value / total) * Math.PI * 2
            const isHovered = hoveredSector === index

            // Draw sector
            ctx.beginPath()
            ctx.arc(centerX, centerY, isHovered ? radius + 5 : radius, currentAngle, currentAngle + angle)
            ctx.lineTo(centerX, centerY)
            ctx.fillStyle = sector.color
            ctx.fill()

            // Add subtle border
            ctx.strokeStyle = '#1f2937'
            ctx.lineWidth = 2
            ctx.stroke()

            // Add hover effect
            if (isHovered) {
                ctx.shadowColor = sector.color
                ctx.shadowBlur = 10
                ctx.fill()
                ctx.shadowBlur = 0
            }

            currentAngle += angle
        })

        // Draw center circle for donut effect
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius * 0.4, 0, Math.PI * 2)
        ctx.fillStyle = '#030712'
        ctx.fill()

    }, [data, hoveredSector])

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current
        if (!canvas) return

        const rect = canvas.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        
        const centerX = canvas.width / 2
        const centerY = canvas.height / 2
        const radius = Math.min(centerX, centerY) - 60

        // Calculate distance from center
        const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2)
        
        if (distance <= radius && distance >= radius * 0.4) {
            // Calculate angle
            const angle = Math.atan2(y - centerY, x - centerX) + Math.PI / 2
            const normalizedAngle = angle < 0 ? angle + Math.PI * 2 : angle

            // Find which sector
            const sectors = data || defaultData
            const total = sectors.reduce((sum, sector) => sum + sector.value, 0)
            let currentAngle = 0
            
            for (let i = 0; i < sectors.length; i++) {
                const sectorAngle = (sectors[i].value / total) * Math.PI * 2
                if (normalizedAngle >= currentAngle && normalizedAngle <= currentAngle + sectorAngle) {
                    setHoveredSector(i)
                    return
                }
                currentAngle += sectorAngle
            }
        }
        
        setHoveredSector(null)
    }

    const sectors = data || defaultData

    return (
        <div className={`glass p-6 rounded-xl border border-white/10 ${className}`}>
            <h3 className="text-lg font-semibold text-white mb-6">섹터별 콘텐츠 분포</h3>
            
            <div className="flex items-center justify-between">
                {/* Canvas Chart */}
                <div className="relative">
                    <canvas
                        ref={canvasRef}
                        width={280}
                        height={280}
                        className="cursor-pointer"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={() => setHoveredSector(null)}
                    />
                    
                    {/* Center text */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-white">
                                {sectors.reduce((sum, sector) => sum + sector.value, 0)}
                            </div>
                            <div className="text-sm text-gray-400">총 콘텐츠</div>
                        </div>
                    </div>
                </div>

                {/* Legend */}
                <div className="space-y-3 ml-8">
                    {sectors.map((sector, index) => (
                        <div 
                            key={sector.name}
                            className={`flex items-center space-x-3 p-2 rounded-lg transition-all cursor-pointer ${
                                hoveredSector === index ? 'bg-white/10' : 'hover:bg-white/5'
                            }`}
                            onMouseEnter={() => setHoveredSector(index)}
                            onMouseLeave={() => setHoveredSector(null)}
                        >
                            <div 
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: sector.color }}
                            />
                            <div className="flex-1">
                                <div className="text-sm font-medium text-white">{sector.name}</div>
                                <div className="text-xs text-gray-400">{sector.value}개</div>
                            </div>
                            <div className="text-sm font-medium text-gray-300">
                                {Math.round((sector.value / sectors.reduce((sum, s) => sum + s.value, 0)) * 100)}%
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
