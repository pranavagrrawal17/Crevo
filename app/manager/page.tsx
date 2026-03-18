"use client"

import { CountUpNumber } from "@/components/shared/CountUpNumber"
import { Users, Wand2, TrendingUp, ChevronRight, Star, Clock } from "lucide-react"
import Link from "next/link"

export default function ManagerDashboard() {
    const clients = [
        { name: "Priya Travels", handle: "@priyatravels", score: 91, healthScore: 88, platform: "Instagram", followers: "182K", nextPost: "Tomorrow" },
        { name: "TechGuru India", handle: "@techguru_in", score: 94, healthScore: 72, platform: "YouTube", followers: "890K", nextPost: "Overdue" },
        { name: "Aarav Eats", handle: "@aarav_eats", score: 78, healthScore: 95, platform: "Instagram", followers: "63K", nextPost: "In 3 days" },
    ]

    return (
        <div className="space-y-6">
            {/* Top Cards */}
            <div className="grid md:grid-cols-4 gap-6">
                {[
                    { label: "Active Clients", value: 8, icon: Users, color: "text-blue-600 bg-blue-50" },
                    { label: "Posts Scheduled", value: 24, icon: Clock, color: "text-amber-600 bg-amber-50" },
                    { label: "AI Captions Generated", value: 137, icon: Wand2, color: "text-purple-600 bg-purple-50" },
                    { label: "Avg Client Score", value: 87, icon: TrendingUp, color: "text-green-600 bg-green-50" },
                ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-[#1B3A6B]"><CountUpNumber end={stat.value} /></div>
                            <div className="text-sm font-medium text-gray-500">{stat.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Client Roster */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-[#1B3A6B] flex items-center gap-2">
                        <Users className="w-6 h-6 text-[#C9A84C]" /> Client Roster
                    </h2>
                    <Link href="/manager/clients" className="text-sm font-semibold text-[#1B3A6B] hover:underline flex items-center gap-1">
                        Manage all <ChevronRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="divide-y divide-gray-50">
                    {clients.map((c, i) => (
                        <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-200 to-purple-200 flex items-center justify-center font-bold text-[#1B3A6B] text-lg shadow-sm">
                                    {c.name.substring(0, 2)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{c.name}</h4>
                                    <p className="text-sm text-gray-500">{c.handle} · {c.platform} · {c.followers}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-8 ml-4">
                                <div className="text-center hidden md:block">
                                    <div className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">Trending</div>
                                    <div className="font-bold text-[#1B3A6B] flex items-center gap-1">
                                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> {c.score}
                                    </div>
                                </div>

                                <div className="text-center hidden md:block">
                                    <div className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">Client Health</div>
                                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${c.healthScore >= 80 ? "bg-green-500" : c.healthScore >= 60 ? "bg-amber-500" : "bg-red-500"}`}
                                            style={{ width: `${c.healthScore}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="text-center">
                                    <div className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">Next Post</div>
                                    <div className={`text-sm font-bold ${c.nextPost === "Overdue" ? "text-red-500" : "text-gray-800"}`}>
                                        {c.nextPost}
                                    </div>
                                </div>

                                <button className="text-sm font-bold text-[#1B3A6B] bg-[#1B3A6B]/10 hover:bg-[#1B3A6B] hover:text-white px-4 py-2 rounded-lg transition-colors">
                                    Manage
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* AI Tools Promo */}
            <div className="bg-gradient-to-r from-[#1B3A6B] to-indigo-900 rounded-2xl p-8 text-white flex justify-between items-center">
                <div>
                    <h3 className="text-2xl font-heading font-bold mb-2 flex items-center gap-2">
                        <Wand2 className="w-6 h-6 text-[#C9A84C]" /> AI Content Studio
                    </h3>
                    <p className="text-indigo-100 max-w-lg">
                        Generate captions, reel scripts, and content calendars for all your clients in seconds. Powered by GPT-4o.
                    </p>
                </div>
                <Link href="/manager/ai-tools" className="bg-[#C9A84C] hover:bg-[#E8C96A] text-white font-bold px-6 py-3 rounded-xl transition-colors flex-shrink-0 shadow-lg">
                    Open AI Studio
                </Link>
            </div>
        </div>
    )
}
