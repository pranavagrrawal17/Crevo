"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    Building2,
    Search,
    Map,
    Briefcase,
    Settings,
    LogOut,
    Bell,
    CreditCard,
    Award
} from "lucide-react"
import { signOut } from "next-auth/react"

export default function BusinessLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()

    const navItems = [
        { label: "Dashboard", href: "/business", icon: Building2 },
        { label: "Elite Rank Board", href: "/business/rank-board", icon: Award },
        { label: "Find Creators", href: "/business/search", icon: Search },
        { label: "Opportunity Board", href: "/business/search/travels", icon: Map },
        { label: "Campaigns", href: "/business/campaigns", icon: Briefcase },
        { label: "Billing", href: "/business/billing", icon: CreditCard },
        { label: "Settings", href: "/business/settings", icon: Settings },
    ]

    return (
        <div className="min-h-screen bg-[#F7F8FC] flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-100 flex flex-col fixed h-full z-50">
                <div className="p-6">
                    <Link href="/" className="text-2xl font-heading font-bold text-[#1B3A6B]">CREVO</Link>
                    <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">Business Suite</div>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${isActive
                                    ? "bg-[#1B3A6B]/5 text-[#1B3A6B]"
                                    : "text-gray-500 hover:text-[#1B3A6B] hover:bg-gray-50"
                                    }`}
                            >
                                <item.icon className={`w-5 h-5 ${isActive ? "text-[#C9A84C]" : ""}`} />
                                <span>{item.label}</span>
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:text-red-500 hover:bg-red-50 w-full transition-all"
                    >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 flex flex-col min-h-screen relative z-10">
                {/* Topbar */}
                <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-40 shadow-sm shadow-[#1B3A6B]/5">
                    <h1 className="text-xl font-semibold text-[#1B3A6B] capitalize">
                        {pathname.split("/").pop() === "business" ? "Dashboard" : pathname.split("/").pop()?.replace("-", " ")}
                    </h1>

                    <div className="flex items-center gap-6">
                        <button className="relative text-gray-500 hover:text-[#1B3A6B] transition-colors">
                            <Bell className="w-6 h-6" />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 border-l pl-6">
                            <div className="text-right hidden md:block">
                                <div className="text-sm font-bold text-gray-900">Acme Corp</div>
                                <div className="text-xs text-gray-500">Brands & Hospitality</div>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#1B3A6B] text-white flex items-center justify-center font-bold">
                                AC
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
