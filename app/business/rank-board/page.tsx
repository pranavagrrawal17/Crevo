"use client"

import { useState, useEffect } from "react"
import { TrendingUp, Award, MapPin, Users, Star, Filter, Loader2, IndianRupee, Instagram, Youtube, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

const niches = ["TRAVEL", "FOOD", "LIFESTYLE", "FITNESS", "TECH", "FASHION", "BEAUTY", "FINANCE", "GAMING", "EDUCATION"]
const cities = ["Mumbai", "Delhi", "Bangalore", "Goa", "Pune", "Hyderabad", "Chennai", "Kolkata"]

export default function RankBoard() {
    const [loading, setLoading] = useState(true)
    const [creators, setCreators] = useState<any[]>([])
    const [filterNiche, setFilterNiche] = useState("all")
    const [filterCity, setFilterCity] = useState("all")

    const fetchRankings = async () => {
        setLoading(true)
        try {
            // In a real app, this would be an API call with filters
            // For now we simulate the data based on seeded patterns
            const res = await fetch("/api/creators/trending")
            const data = await res.json()
            setCreators(data.creators || [])
        } catch (error) {
            console.error("Failed to fetch rankings")
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchRankings()
    }, [])

    const filteredCreators = creators.filter(c => {
        const matchesNiche = filterNiche === "all" || c.niches.includes(filterNiche)
        const matchesCity = filterCity === "all" || c.city === filterCity
        return matchesNiche && matchesCity
    }).sort((a, b) => b.trendingScore - a.trendingScore)

    return (
        <div className="max-w-7xl mx-auto py-10 px-4 space-y-12">
            {/* Header section */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 bg-[#1B3A6B] p-12 rounded-[48px] relative overflow-hidden shadow-2xl">
                <div className="relative z-10 space-y-4">
                    <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-white font-bold text-xs uppercase tracking-widest backdrop-blur-md">
                        <Award className="w-4 h-4 text-[#C9A84C]" /> Official Rankings
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">Elite Rank Board.</h1>
                    <p className="text-white/60 text-lg font-medium max-w-lg">Discover India's top-performing creators based on real-time engagement and authenticity scores.</p>
                </div>

                <div className="relative z-10 flex gap-4">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[32px] text-center">
                        <div className="text-3xl font-black text-white">#1</div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-[#C9A84C]">Daily Leader</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[32px] text-center">
                        <div className="text-3xl font-black text-white">98</div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-green-400">Top Score</div>
                    </div>
                </div>

                <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#C9A84C]/10 rounded-full blur-[100px]" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-900/40 rounded-full blur-[80px]" />
            </header>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 text-[#1B3A6B] font-bold text-sm px-4">
                    <Filter className="w-5 h-5" /> Filter By:
                </div>

                <select
                    onChange={(e) => setFilterNiche(e.target.value)}
                    className="bg-gray-50 border-none rounded-2xl px-6 py-4 font-bold text-sm text-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/10 outline-none"
                >
                    <option value="all">All Niches</option>
                    {niches.map(n => <option key={n} value={n}>{n.charAt(0) + n.slice(1).toLowerCase()}</option>)}
                </select>

                <select
                    onChange={(e) => setFilterCity(e.target.value)}
                    className="bg-gray-50 border-none rounded-2xl px-6 py-4 font-bold text-sm text-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/10 outline-none"
                >
                    <option value="all">Everywhere in India</option>
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>

            {/* Rankings List */}
            {loading ? (
                <div className="py-40 flex flex-col items-center justify-center">
                    <Loader2 className="w-16 h-16 text-[#1B3A6B] animate-spin mb-6" />
                    <p className="text-gray-400 font-bold text-xl">Recalculating Global Trending Scores...</p>
                </div>
            ) : (
                <div className="space-y-6">
                    <AnimatePresence>
                        {filteredCreators.map((creator, index) => (
                            <motion.div
                                key={creator.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-white group hover:bg-[#1B3A6B] p-5 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row items-center gap-8 relative"
                            >
                                {/* Rank Number */}
                                <div className="hidden md:flex items-center justify-center w-16 h-16 bg-gray-50 rounded-2xl font-black text-2xl text-[#1B3A6B] transition-colors group-hover:bg-white/10 group-hover:text-white border border-transparent group-hover:border-white/20">
                                    #{index + 1}
                                </div>

                                {/* Creator Info */}
                                <div className="flex-1 flex items-center gap-6">
                                    <div className="w-20 h-20 rounded-[24px] overflow-hidden border-2 border-gray-100 group-hover:border-white/20 shadow-lg">
                                        <img src={creator.user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${creator.username}`} className="w-full h-full object-cover" alt="" />
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-2xl font-black text-[#1B3A6B] group-hover:text-white transition-colors">{creator.displayName}</h3>
                                            <Star className="w-5 h-5 text-[#C9A84C] fill-[#C9A84C]" />
                                        </div>
                                        <p className="text-gray-500 group-hover:text-white/60 font-bold text-sm tracking-tight flex items-center gap-1.5">
                                            <MapPin className="w-4 h-4" /> {creator.city} • <span className="text-[#C9A84C]">@{creator.username}</span>
                                        </p>
                                    </div>
                                </div>

                                {/* Stats Column */}
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-10 px-8">
                                    <div className="space-y-1">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-white/40">Mo. Reach</div>
                                        <div className="text-xl font-black text-[#1B3A6B] group-hover:text-white">1.2M+</div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-white/40">Engagement</div>
                                        <div className="text-xl font-black text-green-500 group-hover:text-green-400">{creator.authenticityScore}%</div>
                                    </div>
                                    <div className="space-y-1 hidden md:block">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-[#C9A84C] opacity-60">Trending Score</div>
                                        <div className="text-2xl font-black text-[#1B3A6B] group-hover:text-white flex items-center gap-2">
                                            {creator.trendingScore} <TrendingUp className="w-5 h-5 text-[#C9A84C]" />
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-4 pr-4">
                                    <Link
                                        href={`/business/offers/new?creatorId=${creator.id}`}
                                        className="bg-[#1B3A6B] group-hover:bg-[#C9A84C] group-hover:text-[#1B3A6B] text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                                    >
                                        Send Offer <Sparkles className="w-4 h-4" />
                                    </Link>
                                    <div className="hidden lg:flex gap-3">
                                        <div className="p-3 bg-gray-50 group-hover:bg-white/10 rounded-xl text-[#1B3A6B] group-hover:text-white transition-colors">
                                            <Instagram className="w-5 h-5" />
                                        </div>
                                        <div className="p-3 bg-gray-50 group-hover:bg-white/10 rounded-xl text-[#1B3A6B] group-hover:text-white transition-colors">
                                            <Youtube className="w-5 h-5" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {filteredCreators.length === 0 && (
                        <div className="py-32 text-center bg-gray-50 rounded-[48px] border-2 border-dashed border-gray-200">
                            <p className="text-gray-400 font-bold text-xl">No creators found matching these filters.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
