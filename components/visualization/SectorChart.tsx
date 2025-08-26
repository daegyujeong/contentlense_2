
// ===== /components/visualization/SectorChart.tsx =====
import { useEffect, useRef } from 'react'

interface SectorData {
    name: string
    value: number
    color: string
}

interface SectorChartProps {
    data?: SectorData[]
}

export default function SectorChart({ data }: SectorChartProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    const defaultData: SectorData[] = [
        { name: '기술', value: 40, color: '#3b82f6' },
        { name: '디자인', value: 30, color: '#10b981' },
        { name: '마케팅', value: 20, color: '#a855f7' },
        { name: '기타', value: 10, color: '#f59e0b' }
    ]

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const sectors = data || defaultData
        const centerX = 200
        const centerY = 150
        const radius = 80

        let currentAngle = -Math.PI / 2

        sectors.forEach(sector => {
            const angle = (sector.value / 100) * Math.PI * 2

            ctx.beginPath()
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + angle)
            ctx.lineTo(centerX, centerY)
            ctx.fillStyle = sector.color
            ctx.fill()

            const labelAngle = currentAngle + angle / 2
            const labelX = centerX + Math.cos(labelAngle) * (radius + 20)
            const labelY = centerY + Math.sin(labelAngle) * (radius + 20)

            ctx.fillStyle = '#ffffff'
            ctx.font = '12px Inter'
            ctx.textAlign = 'center'
            ctx.fillText(`${sector.name} ${sector.value}%`, labelX, labelY)

            currentAngle += angle
        })
    }, [data])

    return (
        <div className="chart-container">
            <h3 className="font-semibold mb-4">섹터별 분포</h3>
            <canvas ref={canvasRef} width={400} height={300} />
        </div>
    )
}
