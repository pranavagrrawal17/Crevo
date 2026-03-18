"use client"

import { useState } from "react"
import { Search, MapPin, Filter, Briefcase, Camera } from "lucide-react"
import { INDIAN_CITIES, NICHES } from "@/lib/utils"

export default function FindCreators() {
    const [selectedCity, setSelectedCity] = useState("")
    const [selectedNiche, setSelectedNiche] = useState("")
    const [creators] = useState([
        {
            id: "1",
            name: "Priya Mehta",
            username: "@priyatravels",
            niches: ["TRAVEL", "LIFESTYLE"],
            city: "Mumbai",
            followers: "245K",
            trendingScore: 91,
            minRate: 15000,
        },
        {
            id: "2",
            name: "Aarav Sharma",
            username: "@aarav_eats",
            niches: ["FOOD"],
            city: "Bangalore",
            followers: "182K",
            trendingScore: 87,
            minRate: 12000,
        },
        {
            id: "3",
            name: "TechGuru India",
            username: "@techguru",
            niches: ["TECH"],
            city: "Delhi",
            followers: "890K",
            trendingScore: 94,
            minRate: 45000,
        }
    ])

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-[#1B3A6B] to-[#0A1628] rounded-2xl p-8 text-white">
                <h1 className="text-3xl font-heading font-bold mb-2">Find the Perfect Creator</h1>
                <p className="text-indigo-100 max-w-xl mb-8">
                    Search through 15,000+ verified Indian creators. Filter by our proprietary Trending Score to guarantee authentic ROI.
                </p>

                {/* Search Bar */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 bg-white rounded-xl flex items-center px-4 py-1 text-gray-900 shadow-lg">
                        <Search className="w-5 h-5 text-gray-400 mr-2" />
                        <input
                            type="text"
                            placeholder="Search by name, handle, or keyword..."
                            className="w-full py-3 outline-none"
                        />
                    </div>
                    <select
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.target.value)}
                        className="bg-white text-gray-900 rounded-xl px-4 py-3 min-w-[150px] outline-none shadow-lg"
                    >
                        <option value="">Any City</option>
                        {INDIAN_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <select
                        value={selectedNiche}
                        onChange={(e) => setSelectedNiche(e.target.value)}
                        className="bg-white text-gray-900 rounded-xl px-4 py-3 min-w-[150px] outline-none shadow-lg"
                    >
                        <option value="">Any Niche</option>
                        {NICHES.map(n => <option key={n.value} value={n.value}>{n.label}</option>)}
                    </select>
                    <button className="bg-[#C9A84C] hover:bg-[#E8C96A] text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-lg">
                        Search
                    </button>
                </div>
            </div>

            {/* Results Grid */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Showing {creators.length} verified creators</h2>
                <button className="flex items-center gap-2 text-gray-500 hover:text-[#1B3A6B] font-medium border border-gray-200 px-4 py-2 rounded-lg bg-white">
                    <Filter className="w-4 h-4" /> Filters
                </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {creators.map((creator) => (
                    <div key={creator.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                        <div className="p-6 relative">
                            {/* Badge */}
                            <div className="absolute top-4 right-4 bg-amber-50 text-amber-600 font-bold px-2 py-1 rounded text-xs border border-amber-200 flex items-center gap-1">
                                Score: {creator.trendingScore}
                            </div>

                            <div className="w-20 h-20 bg-gradient-to-tr from-indigo-100 to-purple-100 rounded-full mx-auto mb-4 border-4 border-white shadow-md flex items-center justify-center">
                                <Camera className="w-8 h-8 text-indigo-300" />
                            </div>

                            <h3 className="text-lg font-bold text-center text-gray-900">{creator.name}</h3>
                            <p className="text-sm text-gray-500 text-center mb-4">{creator.username}</p>

                            <div className="flex flex-wrap gap-2 justify-center mb-4">
                                {creator.niches.map(n => (
                                    <span key={n} className="text-[10px] uppercase tracking-wider font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                        {n}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-center text-sm mb-4 bg-gray-50 p-3 rounded-lg">
                                <div className="text-center">
                                    <div className="font-bold text-gray-900">{creator.followers}</div>
                                    <div className="text-xs text-gray-500">Followers</div>
                                </div>
                                <div className="text-center border-l pl-4 border-gray-200">
                                    <div className="font-bold text-gray-900 flex items-center gap-1 justify-center">
                                        <MapPin className="w-3 h-3" /> {creator.city}
                                    </div>
                                    <div className="text-xs text-gray-500">Base</div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center">
                                <div>
                                    <div className="text-xs text-gray-500">Starts at</div>
                                    <div className="font-bold text-[#22C55E]">₹{creator.minRate.toLocaleString('en-IN')}</div>
                                </div>
                                <button className="bg-[#1B3A6B] hover:bg-[#0A1628] text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                                    View Profile
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
