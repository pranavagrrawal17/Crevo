"use client"

import { CountUpNumber } from "@/components/shared/CountUpNumber"
import { Search, Map, Wallet, ChevronRight, Briefcase } from "lucide-react"
import Link from "next/link"

export default function BusinessDashboard() {
    return (
        <div className="space-y-6">
            {/* Top Welcome Panel */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-[#1B3A6B] mb-2">Welcome back to Crevo.</h1>
                    <p className="text-gray-500 max-w-xl">
                        You're currently running 2 active campaigns. There are 24 new travel plans posted in your city today.
                    </p>
                    <div className="flex gap-4 mt-6">
                        <Link href="/business/search" className="btn-primary flex items-center gap-2">
                            <Search className="w-4 h-4" /> Find Creators
                        </Link>
                        <Link href="/business/search/travels" className="btn-secondary border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 hover:text-gray-900 border flex items-center gap-2">
                            <Map className="w-4 h-4 text-red-500" /> View Opportunity Board
                        </Link>
                    </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 w-full md:w-auto min-w-[280px]">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                            <Wallet className="w-4 h-4 text-[#C9A84C]" /> Escrow Balance
                        </span>
                    </div>
                    <div className="text-4xl font-bold text-[#1B3A6B] mb-2 font-heading">
                        <CountUpNumber end={125000} prefix="₹" />
                    </div>
                    <div className="text-sm text-gray-500 font-medium pb-4 border-b border-gray-200 mb-4">
                        ₹45,000 locked in active campaigns
                    </div>
                    <button className="text-[#1B3A6B] text-sm font-bold hover:underline w-full text-left">
                        + Add Funds via Razorpay
                    </button>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Quick Stats */}
                <div className="col-span-1 lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { label: "Active Campaigns", value: 2 },
                        { label: "Pending Offers", value: 5 },
                        { label: "Completed Collabs", value: 18 },
                        { label: "Total Spend", value: 340000, prefix: "₹" }
                    ].map((stat, i) => (
                        <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-center">
                            <div className="text-gray-500 text-sm font-semibold mb-2">{stat.label}</div>
                            <div className="text-3xl font-bold text-[#1B3A6B]">
                                {stat.prefix}<CountUpNumber end={stat.value} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Active Campaigns */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                        <h2 className="text-lg font-bold text-[#1B3A6B] flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-[#C9A84C]" /> Active Campaigns
                        </h2>
                        <Link href="/business/campaigns" className="text-sm text-[#1B3A6B] font-semibold hover:underline flex items-center">
                            View all <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-center gap-4">
                        {[
                            { creator: "Priya Travels", task: "Goa Resort Review Reel", status: "Content Pending", date: "Due in 3 days" },
                            { creator: "Aarav Eats", task: "Cafe Mocha Tasting", status: "Reviewing Draft", date: "Due Today" }
                        ].map((c, i) => (
                            <div key={i} className="flex justify-between items-center p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gray-200 rounded-full" />
                                    <div>
                                        <div className="font-bold text-gray-900">{c.task}</div>
                                        <div className="text-sm text-gray-500">with {c.creator}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className={`text-sm font-bold ${c.status === "Reviewing Draft" ? "text-amber-500" : "text-blue-500"}`}>
                                        {c.status}
                                    </div>
                                    <div className="text-xs text-gray-400">{c.date}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Live Opportunity Board Snippet */}
                <div className="bg-gradient-to-br from-[#1B3A6B] to-[#0A1628] rounded-2xl shadow-sm overflow-hidden text-white flex flex-col">
                    <div className="p-6 border-b border-white/10 flex justify-between items-center">
                        <h2 className="text-lg font-bold flex items-center gap-2 text-[#C9A84C]">
                            <Map className="w-5 h-5" /> Live in Mumbai
                        </h2>
                    </div>
                    <div className="p-6 space-y-4">
                        <p className="text-sm text-indigo-100 mb-2">
                            Creators visiting your city right now seeking collaborations:
                        </p>
                        {[
                            { creator: "Neha_Style", followers: "245k", dates: "Oct 12-15" },
                            { creator: "TechGuru_IN", followers: "890k", dates: "Oct 13-14" },
                        ].map((t, i) => (
                            <div key={i} className="bg-white/10 p-4 rounded-xl border border-white/20 backdrop-blur-sm">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="font-bold">{t.creator}</div>
                                    <div className="text-xs bg-amber-400/20 text-amber-300 px-2 py-1 rounded font-bold">{t.followers}</div>
                                </div>
                                <div className="text-xs text-indigo-200 flex justify-between items-end">
                                    <span>{t.dates}</span>
                                    <button className="text-white font-bold hover:text-[#C9A84C] transition-colors">Send Offer</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
