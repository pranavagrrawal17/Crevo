"use client"

import { useState, useEffect } from "react"
import { MapPin, Calendar, Plus, Loader2, Trash2, ExternalLink, Sparkles, Map } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

export default function MyTravelPlans() {
    const [plans, setPlans] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    const fetchPlans = async () => {
        setLoading(true)
        try {
            const res = await fetch("/api/travel-plans")
            const data = await res.json()
            setPlans(data.plans || [])
        } catch (error) {
            console.error("Failed to fetch my plans")
        }
        setLoading(false)
    }

    const deletePlan = async (id: string) => {
        if (!confirm("Are you sure you want to remove this travel plan from the Opportunity Board?")) return

        try {
            const res = await fetch(`/api/travel-plans/${id}`, { method: "DELETE" })
            if (res.ok) {
                toast.success("Travel plan removed")
                setPlans(plans.filter(p => p.id !== id))
            }
        } catch (error) {
            toast.error("Failed to delete plan")
        }
    }

    useEffect(() => {
        fetchPlans()
    }, [])

    return (
        <div className="max-w-6xl mx-auto py-8 px-4 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-10 rounded-[32px] border border-gray-100 shadow-2xl relative overflow-hidden">
                <div className="relative z-10 space-y-2">
                    <h1 className="text-4xl font-heading font-black text-[#1B3A6B] tracking-tight mb-2">My Travel Plans</h1>
                    <p className="text-gray-500 text-lg font-medium">Manage your visibility on the Opportunity Board.</p>
                </div>

                <Link
                    href="/creator/travel-plans/new"
                    className="relative z-10 bg-[#1B3A6B] hover:bg-[#0A1628] text-white px-8 py-4 rounded-[20px] font-black shadow-xl hover:shadow-blue-900/10 transition-all flex items-center gap-2.5 active:scale-95"
                >
                    <Plus className="w-5 h-5" /> Post New Trip
                </Link>

                <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C9A84C]/5 rounded-full blur-[40px]" />
            </div>

            {loading ? (
                <div className="py-24 flex flex-col items-center justify-center bg-white rounded-[32px] border border-gray-100 border-dashed">
                    <Loader2 className="w-12 h-12 text-[#1B3A6B] animate-spin mb-4" />
                    <p className="text-gray-400 font-bold text-lg">Loading your travel schedule...</p>
                </div>
            ) : plans.length === 0 ? (
                <div className="bg-white rounded-[32px] p-24 text-center border border-gray-100 shadow-sm relative group overflow-hidden">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300 ring-8 ring-gray-50/50">
                        <Map className="w-12 h-12" />
                    </div>
                    <h3 className="text-3xl font-black text-[#1B3A6B] mb-3 tracking-tight">No Active Trips</h3>
                    <p className="text-gray-500 max-w-sm mx-auto font-medium text-lg mb-8 leading-relaxed">
                        Businesses can't find you if you don't post your travel plans. Get discovered by local brands today!
                    </p>
                    <Link href="/creator/travel-plans/new" className="inline-flex items-center gap-2.5 bg-[#1B3A6B] text-white px-10 py-5 rounded-[24px] font-black shadow-2xl transition-all active:scale-95">
                        Post Your First Trip <Sparkles className="w-5 h-5 text-[#C9A84C]" />
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-8">
                    {plans.map((plan) => (
                        <div key={plan.id} className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
                            <div className="flex justify-between items-start mb-6 border-b border-gray-50 pb-6">
                                <div className="space-y-1.5">
                                    <h3 className="text-2xl font-black text-[#1B3A6B] flex items-center gap-3 tracking-tight">
                                        <MapPin className="w-6 h-6 text-red-500" /> {plan.destinationCity}
                                    </h3>
                                    <p className="text-gray-400 font-bold text-sm italic">"{plan.destination}"</p>
                                </div>
                                <div className="bg-green-50 text-green-600 px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-wider border border-green-100">
                                    Active on Board
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6 mb-8">
                                <div className="space-y-4">
                                    <div>
                                        <div className="text-[10px] font-black uppercase tracking-widest text-[#1B3A6B] opacity-40 mb-2">Duration</div>
                                        <div className="flex items-center gap-2 text-[#1B3A6B] font-black text-sm">
                                            <Calendar className="w-4 h-4" />
                                            {new Date(plan.startDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} - {new Date(plan.endDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-black uppercase tracking-widest text-[#1B3A6B] opacity-40 mb-2">Asking Budget</div>
                                        <div className="text-green-600 font-black text-lg">₹{(plan.minimumBudget || 5000).toLocaleString()}+</div>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-[#1B3A6B] opacity-40 mb-2">Collab Type</div>
                                    <div className="bg-[#1B3A6B]/5 text-[#1B3A6B] px-3 py-2 rounded-xl text-xs font-black border border-[#1B3A6B]/5 inline-block capitalize">
                                        {plan.collabType?.replace("_", " ") || "Paid & Barter"}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                                <div className="flex items-center gap-2 text-[#1B3A6B] font-bold text-xs">
                                    <Sparkles className="w-4 h-4 text-[#C9A84C]" /> 12 brands nearby
                                </div>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => deletePlan(plan.id)}
                                        className="p-3 text-gray-300 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                    <Link
                                        href={`/business/search/travels`}
                                        className="bg-gray-50 hover:bg-gray-100 text-[#1B3A6B] px-6 py-3 rounded-xl font-black text-xs transition-all flex items-center gap-2"
                                    >
                                        View on Board <ExternalLink className="w-4 h-4" />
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
