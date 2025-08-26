// ===== /components/layout/Header.tsx =====
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Bell, Zap } from 'lucide-react'

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <header className="glass fixed top-0 w-full z-50 border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            <Zap className="h-8 w-8 text-indigo-500" />
                            <span className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                                ContentLens
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:ml-10 md:flex md:space-x-8">
                            <Link href="/dashboard" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-all">
                                대시보드
                            </Link>
                            <Link href="/analytics" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-all">
                                분석
                            </Link>
                            <Link href="/platforms" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-all">
                                플랫폼
                            </Link>
                            <Link href="/settings" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-all">
                                설정
                            </Link>
                        </nav>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center space-x-4">
                        <button className="p-2 text-gray-400 hover:text-white transition-all">
                            <Bell className="h-6 w-6" />
                        </button>

                        <div className="relative">
                            <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-800 transition-all">
                                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600"></div>
                                <span className="hidden md:block text-sm">사용자</span>
                            </button>
                        </div>

                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 text-gray-400 hover:text-white"
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}
