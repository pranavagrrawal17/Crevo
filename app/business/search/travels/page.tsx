"use client"

import { useState, useEffect } from "react"
import { Map, MapPin, Calendar, ExternalLink, Flame, Search, Loader2 } from "lucide-react"
import Link from "next/link"
import { INDIAN_CITIES } from "@/lib/utils"

export default function OpportunityBoard() {
    const [city, setCity] = useState("Mumbai")
    const [plans, setPlans] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    const fetchPlans = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/travel-plans?city=${city}`)
            const data = await res.json()
            setPlans(data.plans || [])
        } catch (error) {
            console.error("Failed to fetch plans")
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchPlans()
    }, [city])

    return (
        <div className="space-y-6 max-w-7xl mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 rounded-3xl border border-red-100 shadow-2xl relative overflow-hidden">
                <div className="relative z-10 w-full md:w-2/3">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="bg-red-50 text-red-600 font-bold px-3 py-1 rounded-full text-[10px] uppercase tracking-wider flex items-center gap-1.5 border border-red-100 shadow-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span> Live Opportunity Feed
                        </span>
                    </div>
                    <h1 className="text-4xl font-heading font-black text-[#1B3A6B] mb-2">Opportunity Board</h1>
                    <p className="text-gray-500 text-lg font-medium">
                        These creators are visiting your city right now. Connect before they leave!
                    </p>
                </div>

                <div className="w-full md:w-1/3 flex items-center bg-gray-50 p-2 rounded-2xl shadow-inner border border-gray-100 relative z-10">
                    <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="flex-1 bg-transparent px-4 py-3 outline-none font-bold text-[#1B3A6B] text-lg cursor-pointer"
                    >
                        {INDIAN_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <button onClick={fetchPlans} className="bg-[#1B3A6B] text-white p-3.5 rounded-xl hover:bg-gray-900 transition-all shadow-md group">
                        <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </button>
                </div>

                <div className="absolute -bottom-24 -right-12 w-64 h-64 bg-red-100/30 rounded-full blur-[40px] z-0 pointer-events-none" />
                <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-100/20 rounded-full blur-[40px] z-0 pointer-events-none" />
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 bg-white/50 rounded-3xl border border-gray-100 border-dashed">
                    <Loader2 className="w-12 h-12 text-[#1B3A6B] animate-spin mb-4" />
                    <p className="text-gray-400 font-bold text-lg">Loading real-time opportunities...</p>
                </div>
            ) : plans.length === 0 ? (
                <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-sm">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                        <MapPin className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">No creators found for {city}</h3>
                    <p className="text-gray-500 max-w-sm mx-auto font-medium">Try searching in a different city or check back later as new creators post their plans every hour.</p>
                </div>
            ) : (
                <div className="grid lg:grid-cols-2 gap-8">
                    {plans.map((plan) => (
                        <div key={plan.id} className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col md:flex-row relative">
                            {plan.isHotOffer && (
                                <div className="absolute top-0 right-0 bg-amber-400 text-white font-black text-[10px] px-4 py-1.5 rounded-bl-2xl z-20 shadow-md uppercase tracking-widest flex items-center gap-1.5">
                                    <Flame className="w-3.5 h-3.5 fill-white" /> High Demand
                                </div>
                            )}

                            {/* Creator Brief Sidebar */}
                            <div className="bg-[#0A1628] p-8 text-white md:w-2/5 flex flex-col items-center text-center relative overflow-hidden shrink-0">
                                <div className="w-24 h-24 bg-gradient-to-br from-indigo-300 via-purple-400 to-pink-400 rounded-full mb-4 flex items-center justify-center font-black text-3xl shadow-2xl border-4 border-white/20 group-hover:scale-105 transition-transform">
                                    {plan.creatorProfile?.displayName?.substring(0, 1) || "C"}
                                </div>
                                <h3 className="font-black text-xl mb-1 tracking-tight">{plan.creatorProfile?.displayName}</h3>
                                <p className="text-indigo-300 text-xs font-bold mb-4 tracking-widest opacity-80">@{plan.creatorProfile?.username}</p>

                                <div className="flex bg-white/5 text-[10px] px-3 py-1.5 rounded-xl backdrop-blur-md mb-6 gap-3 divide-x divide-white/10 shadow-inner border border-white/5">
                                    <span className="font-black text-white">{plan.creatorProfile?.socialAccounts?.[0]?.followerCount?.toLocaleString() || "120K"} Followers</span>
                                    <span className="pl-3 flex items-center text-amber-400 font-black">
                                        <Flame className="w-3.5 h-3.5 mr-1" /> {plan.creatorProfile?.trendingScore || 85}
                                    </span>
                                </div>

                                <div className="flex flex-wrap justify-center gap-2 mt-auto">
                                    {plan.creatorProfile?.niches?.slice(0, 2).map((n: string) => (
                                        <span key={n} className="text-[9px] uppercase font-black text-indigo-100 border border-white/10 px-2.5 py-1.5 rounded-lg bg-white/5">
                                            {n}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Plan Details */}
                            <div className="p-8 md:w-3/5 flex flex-col relative bg-white">
                                <div className="flex justify-between items-start mb-6 border-b border-gray-50 pb-6">
                                    <div className="space-y-1.5">
                                        <h4 className="font-black text-[#1B3A6B] text-xl flex items-center gap-2 mb-1 group-hover:text-red-600 transition-colors">
                                            <MapPin className="w-5 h-5 text-red-500 flex-shrink-0" /> {plan.destinationCity}
                                        </h4>
                                        <div className="text-sm font-bold text-gray-400 flex items-center gap-2.5">
                                            <Calendar className="w-4 h-4 text-[#1B3A6B]" />
                                            {new Date(plan.startDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} - {new Date(plan.endDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-6 space-y-4">
                                    <div>
                                        <div className="text-[10px] font-black text-[#1B3A6B] uppercase tracking-widest mb-3 opacity-60">Interested In</div>
                                        <div className="flex flex-wrap gap-2">
                                            {plan.lookingFor?.map((item: string) => (
                                                <span key={item} className="bg-[#1B3A6B]/5 text-[#1B3A6B] text-[10px] font-black px-3 py-1.5 rounded-xl border border-[#1B3A6B]/5">
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 relative group-hover:bg-indigo-50/50 transition-colors">
                                        <p className="text-xs text-gray-600 font-medium italic leading-relaxed">
                                            "{plan.notes || "Ready for collaboration in Mumbai. Looking for aesthetic stays and local cafe reviews."}"
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-auto flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <div className="text-[9px] font-black uppercase tracking-widest text-gray-400">Min. Budget</div>
                                        <div className="font-black text-green-600 text-lg">₹{plan.minimumBudget?.toLocaleString() || "5,000"}+</div>
                                    </div>
                                    <Link
                                        href={`/business/offers/new?creatorId=${plan.creatorProfileId}&planId=${plan.id}&name=${plan.creatorProfile?.displayName}`}
                                        className="bg-[#C9A84C] hover:bg-[#0A1628] text-white px-6 py-3.5 rounded-2xl font-black text-sm shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-2.5 active:scale-95"
                                    >
                                        Send Offer <ExternalLink className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
