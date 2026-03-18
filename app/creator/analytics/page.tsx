"use client"

import { TrendingUp, TrendingDown, Users, Heart, Eye, BarChart3 } from "lucide-react"
import { CountUpNumber } from "@/components/shared/CountUpNumber"
import { TrendingScoreBadge } from "@/components/creator/TrendingScoreBadge"

const WEEKLY_DATA = [65, 72, 68, 80, 75, 88, 91]
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export default function CreatorAnalytics() {
    const maxVal = Math.max(...WEEKLY_DATA)
    const breakdown = {
        instagramScore: 22,
        youtubeScore: 15,
        engagementScore: 18,
        frequencyScore: 12,
        activityScore: 14,
    }

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#1B3A6B] to-[#0A1628] rounded-2xl p-8 text-white">
                <h1 className="text-3xl font-heading font-bold mb-2 flex items-center gap-3">
                    <BarChart3 className="w-8 h-8 text-[#C9A84C]" /> Creator Analytics
                </h1>
                <p className="text-indigo-100">Track your growth, engagement, and earnings in one place.</p>
            </div>

            {/* Score + Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                    { label: "Total Followers", value: 245000, suffix: "", icon: Users, change: "+2.3K", positive: true },
                    { label: "Avg Engagement", value: 4.8, suffix: "%", icon: Heart, change: "+0.3%", positive: true },
                    { label: "Profile Views", value: 18400, suffix: "", icon: Eye, change: "-1.1K", positive: false },
                    { label: "Reel Reach", value: 820000, suffix: "", icon: TrendingUp, change: "+45K", positive: true },
                ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 bg-[#1B3A6B]/10 rounded-xl flex items-center justify-center">
                                <stat.icon className="w-5 h-5 text-[#1B3A6B]" />
                            </div>
                            <span className={`text-xs font-bold flex items-center gap-1 ${stat.positive ? "text-green-500" : "text-red-500"}`}>
                                {stat.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                {stat.change}
                            </span>
                        </div>
                        <div className="text-2xl font-bold text-[#1B3A6B] mb-1">
                            <CountUpNumber end={stat.value} />{stat.suffix}
                        </div>
                        <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
                    </div>
                ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Engagement Chart (Mini Bar Chart) */}
                <div className="md:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-[#1B3A6B]">Weekly Reel Performance</h2>
                        <span className="text-xs font-bold bg-[#1B3A6B]/10 text-[#1B3A6B] px-3 py-1 rounded-full">
                            Last 7 days
                        </span>
                    </div>
                    <div className="flex items-end justify-between gap-3 h-40">
                        {WEEKLY_DATA.map((val, i) => (
                            <div key={i} className="flex flex-col items-center gap-2 flex-1">
                                <div className="text-xs font-bold text-gray-500">{val}k</div>
                                <div
                                    className="w-full rounded-t-lg bg-gradient-to-t from-[#1B3A6B] to-[#3A6BC9] transition-all duration-700"
                                    style={{ height: `${(val / maxVal) * 100}%` }}
                                />
                                <div className="text-xs text-gray-400 font-medium">{DAYS[i]}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Trending Score Breakdown */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col items-center">
                    <h2 className="text-lg font-bold text-[#1B3A6B] mb-6 self-start">Trending Score</h2>
                    <TrendingScoreBadge
                        score={81}
                        rank={42}
                        category="Travel"
                        weeklyChange={+3}
                        showBreakdown={true}
                        breakdown={breakdown}
                    />
                </div>
            </div>

            {/* Platform Breakdown */}
            <div className="grid md:grid-cols-2 gap-6">
                {[
                    {
                        platform: "Instagram",
                        color: "from-pink-500 to-purple-600",
                        followers: "182K",
                        er: "5.2%",
                        posts: 48,
                        top: "Goa Travel Reel – 2.1M views"
                    },
                    {
                        platform: "YouTube",
                        color: "from-red-500 to-red-700",
                        followers: "63K",
                        er: "6.1%",
                        posts: 12,
                        top: "48hrs in Rishikesh – 340K views"
                    }
                ].map((p, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className={`h-2 w-full bg-gradient-to-r ${p.color}`} />
                        <div className="p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">{p.platform}</h3>
                            <div className="grid grid-cols-3 gap-4 mb-4">
                                <div className="text-center">
                                    <div className="text-xl font-bold text-[#1B3A6B]">{p.followers}</div>
                                    <div className="text-xs text-gray-500 font-medium">{p.platform === "Instagram" ? "Followers" : "Subscribers"}</div>
                                </div>
                                <div className="text-center border-x border-gray-100">
                                    <div className="text-xl font-bold text-[#1B3A6B]">{p.er}</div>
                                    <div className="text-xs text-gray-500 font-medium">Eng. Rate</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-xl font-bold text-[#1B3A6B]">{p.posts}</div>
                                    <div className="text-xs text-gray-500 font-medium">Posts</div>
                                </div>
                            </div>
                            <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 text-sm text-gray-600">
                                <span className="font-bold text-[#1B3A6B]">Top Post:</span> {p.top}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
