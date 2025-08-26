
// ===== /components/effects/FlickeringGrid.tsx =====
import { useEffect, useRef } from 'react'

export default function FlickeringGrid() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const resizeCanvas = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }

        resizeCanvas()
        window.addEventListener('resize', resizeCanvas)

        const gridSize = 30
        const dots: Array<{
            x: number
            y: number
            opacity: number
            targetOpacity: number
            speed: number
        }> = []

        for (let x = 0; x < canvas.width; x += gridSize) {
            for (let y = 0; y < canvas.height; y += gridSize) {
                dots.push({
                    x,
                    y,
                    opacity: Math.random() * 0.5,
                    targetOpacity: Math.random() * 0.5,
                    speed: 0.01 + Math.random() * 0.02
                })
            }
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            dots.forEach(dot => {
                if (Math.random() < 0.02) {
                    dot.targetOpacity = Math.random() * 0.5
                }

                dot.opacity += (dot.targetOpacity - dot.opacity) * dot.speed

                ctx.fillStyle = `rgba(99, 102, 241, ${dot.opacity})`
                ctx.beginPath()
                ctx.arc(dot.x, dot.y, 1, 0, Math.PI * 2)
                ctx.fill()
            })

            requestAnimationFrame(animate)
        }

        animate()

        return () => {
            window.removeEventListener('resize', resizeCanvas)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
        />
    )
}
