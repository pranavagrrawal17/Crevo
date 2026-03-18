"use client"

import { useState } from "react"
import { Users, Search, Plus, MapPin, Star, MoreVertical, TrendingUp, Calendar, ArrowUpRight } from "lucide-react"
import Link from "next/link"

export default function MyClients() {
    const [searchTerm, setSearchTerm] = useState("")

    const clients = [
        { id: 1, name: "Priya Travels", handle: "@priyatravels", score: 91, health: 88, platform: "Instagram", followers: "182K", city: "Delhi", status: "Active" },
        { id: 2, name: "TechGuru India", handle: "@techguru_in", score: 94, health: 72, platform: "YouTube", followers: "890K", city: "Bangalore", status: "Review" },
        { id: 3, name: "Aarav Eats", handle: "@aarav_eats", score: 78, health: 95, platform: "Instagram", followers: "63K", city: "Mumbai", status: "Active" },
        { id: 4, name: "Fashion Vera", handle: "@fashionvera", score: 85, health: 82, platform: "Instagram", followers: "120K", city: "Goa", status: "Active" },
        { id: 5, name: "The Digital Nomad", handle: "@nomad_life", score: 88, health: 90, platform: "YouTube", followers: "450K", city: "Pune", status: "Active" },
    ]

    const filteredClients = clients.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.handle.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-8">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-4xl font-black text-[#1B3A6B] tracking-tighter">My Clients.</h1>
                    <p className="text-gray-500 font-medium mt-1">Manage and track performance for your agency's roster.</p>
                </div>
                <button className="bg-[#1B3A6B] text-white px-6 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-[#1B3A6B]/20 hover:-translate-y-1 transition-all active:scale-95">
                    <Plus className="w-5 h-5" /> Add New Client
                </button>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                    { label: "Total Managed", value: "12", sub: "+2 this month" },
                    { label: "Avg Engagement", value: "4.8%", sub: "Above industry avg" },
                    { label: "Rev Generated", value: "₹24.5L", sub: "Last 30 days" },
                    { label: "Client Health", value: "92%", sub: "Strong retention" },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                        <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</div>
                        <div className="text-3xl font-black text-[#1B3A6B]">{stat.value}</div>
                        <div className="text-xs font-bold text-green-500 mt-1">{stat.sub}</div>
                    </div>
                ))}
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search by name or handle..."
                        className="w-full pl-12 pr-6 py-4 bg-gray-50 border-none rounded-2xl font-medium focus:ring-2 focus:ring-[#1B3A6B]/10 outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <select className="bg-gray-50 px-6 py-4 rounded-2xl font-bold text-sm text-[#1B3A6B] border-none outline-none">
                        <option>All Platforms</option>
                        <option>Instagram</option>
                        <option>YouTube</option>
                    </select>
                    <select className="bg-gray-50 px-6 py-4 rounded-2xl font-bold text-sm text-[#1B3A6B] border-none outline-none">
                        <option>Sort by Score</option>
                        <option>Sort by Health</option>
                    </select>
                </div>
            </div>

            {/* Clients Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredClients.map((c) => (
                    <div key={c.id} className="bg-white rounded-[40px] p-8 border border-gray-100 shadow-sm hover:shadow-2xl transition-all group overflow-hidden relative">
                        {/* Background Ornament */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#1B3A6B]/5 rounded-bl-[64px] -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div className="w-16 h-16 rounded-2xl bg-[#1B3A6B] text-white flex items-center justify-center font-black text-xl shadow-lg shadow-[#1B3A6B]/20">
                                {c.name.substring(0, 2)}
                            </div>
                            <button className="p-2 hover:bg-gray-50 rounded-xl">
                                <MoreVertical className="w-5 h-5 text-gray-400" />
                            </button>
                        </div>

                        <div className="space-y-1 mb-8 relative z-10">
                            <h3 className="text-2xl font-black text-[#1B3A6B] tracking-tight group-hover:text-[#C9A84C] transition-colors">{c.name}</h3>
                            <div className="flex items-center gap-2 text-sm font-bold text-gray-400">
                                <span className="text-[#1B3A6B]">{c.handle}</span> • {c.platform}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 mt-2 uppercase tracking-widest">
                                <MapPin className="w-3 h-3" /> {c.city}, India
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-gray-50 p-4 rounded-2xl">
                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Followers</div>
                                <div className="text-lg font-black text-[#1B3A6B]">{c.followers}</div>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-2xl">
                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Eng. Score</div>
                                <div className="text-lg font-black text-[#1B3A6B] flex items-center gap-1">
                                    <TrendingUp className="w-4 h-4 text-green-500" /> {c.score}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-gray-100">
                            <div className="flex justify-between items-center text-sm font-bold">
                                <span className="text-gray-400">Client Health</span>
                                <span className={c.health >= 85 ? "text-green-500" : "text-amber-500"}>{c.health}%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-1000 ${c.health >= 85 ? "bg-green-500" : "bg-amber-500"}`}
                                    style={{ width: `${c.health}%` }}
                                />
                            </div>
                        </div>

                        <Link
                            href={`/manager/ai-tools?client=${c.id}`}
                            className="mt-8 flex items-center justify-center gap-2 w-full py-4 rounded-2xl border-2 border-[#1B3A6B] text-[#1B3A6B] font-black hover:bg-[#1B3A6B] hover:text-white transition-all active:scale-95"
                        >
                            Generate Content <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}
