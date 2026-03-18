"use client"

import { useState } from "react"
import { Briefcase, Clock, FileCheck, Search } from "lucide-react"
import { CountUpNumber } from "@/components/shared/CountUpNumber"

export default function BusinessCampaigns() {
    const [activeTab, setActiveTab] = useState("ACTIVE")
    const [campaigns] = useState([
        {
            id: "1",
            creator: "Priya Travels (@priyatravels)",
            avatar: "PT",
            task: "Goa Resort Review Reel",
            budget: 25000,
            status: "ACTIVE",
            progress: 60,
            nextDeadline: "Draft Due Tomorrow",
            deliverables: "1 Reel (60s), 3 Stories",
        },
        {
            id: "2",
            creator: "TechGuru India (@techguru_in)",
            avatar: "TG",
            task: "Headphone Unboxing Vlog",
            budget: 45000,
            status: "PENDING_ACCEPTANCE",
            progress: 0,
            nextDeadline: "Awaiting Creator Approval",
            deliverables: "1 YouTube Integration",
        },
        {
            id: "3",
            creator: "Aarav Eats (@aarav_eats)",
            avatar: "AE",
            task: "Cafe Mocha Tasting",
            budget: 15000,
            status: "COMPLETED",
            progress: 100,
            nextDeadline: "Paid & Published",
            deliverables: "1 Reel (30s) + Barter",
        }
    ])

    const filteredCampaigns = campaigns.filter(c => activeTab === "ALL" ? true : c.status === activeTab)

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-[#1B3A6B] to-[#0A1628] rounded-2xl p-8 text-white">
                <div className="flex justify-between items-start">
                    <div className="max-w-2xl">
                        <h1 className="text-3xl font-heading font-bold mb-2 flex items-center gap-2">
                            <Briefcase className="w-8 h-8 text-[#C9A84C]" /> Campaign Manager
                        </h1>
                        <p className="text-indigo-100 mt-2 text-lg">
                            Track active collaborations, review drafts, and manage Escrow payouts in one place.
                        </p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 border border-white/20 backdrop-blur-md hidden md:block">
                        <div className="text-sm font-bold text-indigo-200 uppercase tracking-widest mb-1">Total Spent</div>
                        <div className="text-3xl font-bold font-heading">
                            ₹<CountUpNumber end={340000} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex bg-white rounded-xl shadow-sm border border-gray-100 p-1">
                    {["ACTIVE", "PENDING_ACCEPTANCE", "COMPLETED", "ALL"].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === tab
                                    ? "bg-[#1B3A6B] text-white"
                                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                                }`}
                        >
                            {tab.replace("_", " ")}
                        </button>
                    ))}
                </div>
                <div className="flex-1 max-w-sm bg-white rounded-xl flex items-center px-4 py-1 text-gray-900 shadow-sm border border-gray-100">
                    <Search className="w-4 h-4 text-gray-400 mr-2" />
                    <input
                        type="text"
                        placeholder="Search campaigns..."
                        className="w-full py-2 outline-none text-sm font-medium"
                    />
                </div>
            </div>

            {/* List */}
            <div className="space-y-4">
                {filteredCampaigns.map(camp => (
                    <div key={camp.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row group hover:border-[#1B3A6B]/20 transition-colors cursor-pointer">
                        <div className="p-6 md:w-1/3 border-r border-gray-50 flex flex-col bg-gray-50/50">
                            <div className="flex items-start gap-4 mb-4">
                                <div className="w-12 h-12 bg-gradient-to-tr from-indigo-100 to-purple-100 rounded-full flex items-center justify-center font-bold text-[#1B3A6B] text-lg shadow-sm border-2 border-white">
                                    {camp.avatar}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 group-hover:text-[#1B3A6B] transition-colors line-clamp-1">{camp.task}</h3>
                                    <p className="text-sm text-gray-500">{camp.creator}</p>
                                </div>
                            </div>

                            <div className="mt-auto">
                                <div className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-1">Budget</div>
                                <div className="font-bold text-xl text-[#22C55E]">₹{camp.budget.toLocaleString('en-IN')}</div>
                            </div>
                        </div>

                        <div className="p-6 md:w-2/3 flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Deliverables</div>
                                    <div className="font-bold text-gray-700">{camp.deliverables}</div>
                                </div>
                                <div>
                                    <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1 ${camp.status === "ACTIVE" ? "bg-blue-100 text-blue-700" :
                                            camp.status === "COMPLETED" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                                        }`}>
                                        {camp.status === "ACTIVE" ? <Clock className="w-3 h-3" /> : <FileCheck className="w-3 h-3" />}
                                        {camp.status.replace("_", " ")}
                                    </span>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <div className="text-sm font-bold text-[#1B3A6B]">{camp.nextDeadline}</div>
                                    <div className="text-xs font-bold text-gray-400">{camp.progress}%</div>
                                </div>
                                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-1000 ${camp.status === "COMPLETED" ? "bg-[#22C55E]" : "bg-[#C9A84C]"
                                            }`}
                                        style={{ width: `${camp.progress}%` }}
                                    />
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end gap-3">
                                <button className="text-sm font-bold text-gray-500 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-lg bg-white transition-colors">
                                    View Details
                                </button>
                                {camp.status === "ACTIVE" && (
                                    <button className="text-sm font-bold text-white bg-[#1B3A6B] hover:bg-[#0A1628] px-4 py-2 rounded-lg transition-colors">
                                        Message Creator
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}

                {filteredCampaigns.length === 0 && (
                    <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 text-gray-500">
                        <Briefcase className="w-12 h-12 text-gray-300 mb-4 mx-auto" />
                        <h3 className="text-lg font-bold text-gray-900">No campaigns found</h3>
                        <p>You don't have any {activeTab.toLowerCase().replace("_", " ")} campaigns matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
