"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    LayoutDashboard,
    MapPin,
    MessageSquare,
    TrendingUp,
    Settings,
    LogOut,
    Bell
} from "lucide-react"
import { signOut } from "next-auth/react"

export default function CreatorLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()

    const navItems = [
        { label: "Dashboard", href: "/creator", icon: LayoutDashboard },
        { label: "Travel Plans", href: "/creator/travel-plans", icon: MapPin },
        { label: "Offers", href: "/creator/offers", icon: MessageSquare },
        { label: "Analytics", href: "/creator/analytics", icon: TrendingUp },
        { label: "Settings", href: "/creator/settings", icon: Settings },
    ]

    return (
        <div className="min-h-screen bg-[#F7F8FC] flex">
            {/* Sidebar */}
            <aside className="w-64 bg-[#0A1628] text-white fixed h-full flex flex-col">
                <div className="p-6">
                    <Link href="/" className="text-2xl font-heading font-bold text-[#C9A84C]">CREVO</Link>
                    <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Creator Studio</div>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
                                    ? "bg-[#1B3A6B] text-white"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                <item.icon className="w-5 h-5" />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-white/5 w-full transition-all"
                    >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 flex flex-col min-h-screen">
                {/* Topbar */}
                <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-40">
                    <h1 className="text-xl font-semibold text-[#1B3A6B] capitalize">
                        {pathname.split("/").pop() === "creator" ? "Dashboard" : pathname.split("/").pop()?.replace("-", " ")}
                    </h1>

                    <div className="flex items-center gap-6">
                        <button className="relative text-gray-500 hover:text-[#1B3A6B] transition-colors">
                            <Bell className="w-6 h-6" />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden md:block">
                                <div className="text-sm font-bold text-gray-900">Aarav Sharma</div>
                                <div className="text-xs text-gray-500">@aarav_creates</div>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#C9A84C] to-[#1B3A6B] text-white flex items-center justify-center font-bold">
                                AS
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-8 flex-1">
                    {children}
                </div>
            </main>
        </div>
    )
}
