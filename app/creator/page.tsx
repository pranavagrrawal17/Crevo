"use client"

import { TrendingScoreBadge } from "@/components/creator/TrendingScoreBadge"
import { CountUpNumber } from "@/components/shared/CountUpNumber"
import { MapPin, Inbox, TrendingUp, ChevronRight, Eye } from "lucide-react"
import Link from "next/link"

export default function CreatorDashboard() {
    const mockBreakdown = {
        instagramScore: 22,
        youtubeScore: 15,
        engagementScore: 18,
        frequencyScore: 12,
        activityScore: 14,
    }

    return (
        <div className="space-y-6">
            {/* Welcome & Score Overview */}
            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-gradient-to-r from-[#1B3A6B] to-[#0A1628] rounded-2xl p-8 text-white relative overflow-hidden">
                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div>
                            <span className="bg-white/10 text-amber-300 font-semibold px-3 py-1 rounded-full text-xs uppercase tracking-widest backdrop-blur-md mb-4 inline-block">
                                Top 5% Creator
                            </span>
                            <h1 className="text-3xl font-heading font-bold mb-2">Welcome back, Aarav! 👋</h1>
                            <p className="text-indigo-100 max-w-md">
                                Your profile is getting attention. You have 3 new collab offers for your upcoming trip to Goa.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10">
                            <div>
                                <div className="text-sm text-indigo-200 mb-1">Total Earnings</div>
                                <div className="text-2xl font-bold"><CountUpNumber end={45000} prefix="₹" /></div>
                            </div>
                            <div>
                                <div className="text-sm text-indigo-200 mb-1">Active Offers</div>
                                <div className="text-2xl font-bold"><CountUpNumber end={8} /></div>
                            </div>
                            <div>
                                <div className="text-sm text-indigo-200 mb-1">Collabs Done</div>
                                <div className="text-2xl font-bold"><CountUpNumber end={12} /></div>
                            </div>
                        </div>
                    </div>
                    {/* Abstract BG */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A84C]/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                </div>

                {/* Trending Score Widget */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Your Trending Score</h3>
                    <TrendingScoreBadge
                        score={81}
                        rank={42}
                        category="Travel"
                        weeklyChange={+3}
                        showBreakdown={false}
                        breakdown={mockBreakdown}
                    />
                    <Link href="/creator/analytics" className="mt-6 text-[#1B3A6B] text-sm font-semibold hover:underline flex items-center gap-1">
                        View full breakdown <ChevronRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Recent Offers */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-[#1B3A6B] flex items-center gap-2">
                            <Inbox className="w-5 h-5 text-[#C9A84C]" /> New Offers
                        </h2>
                        <Link href="/creator/offers" className="text-sm text-gray-500 hover:text-[#1B3A6B]">View all</Link>
                    </div>

                    <div className="space-y-4">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900 group-hover:text-[#1B3A6B] transition-colors">
                                            {["Cafe Mocha", "Wanderlust Stays", "TechGear India"][i]}
                                        </h4>
                                        <p className="text-sm text-gray-500 flex items-center gap-1">
                                            <MapPin className="w-3 h-3" /> {["Mumbai", "Goa", "Bangalore"][i]}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-[#22C55E]">₹{[15000, 25000, 10000][i]}</div>
                                    <div className="text-xs text-gray-400">2h ago</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Travel Plans */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-[#1B3A6B] flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-red-500" /> Active Travel Plans
                        </h2>
                        <Link href="/creator/travel-plans" className="text-sm text-gray-500 hover:text-[#1B3A6B]">Manage</Link>
                    </div>

                    <div className="flex-1 flex flex-col justify-center items-center text-center p-6 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
                        <div className="w-16 h-16 bg-white shadow-sm rounded-full flex items-center justify-center mb-4 text-[#1B3A6B]">
                            <MapPin className="w-8 h-8" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">No upcoming travel plans</h3>
                        <p className="text-sm text-gray-500 max-w-xs mb-6">
                            Post your next trip to the Opportunity Board to let local businesses send you collaboration offers.
                        </p>
                        <button className="btn-primary text-sm px-5 py-2">Create Travel Plan</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
