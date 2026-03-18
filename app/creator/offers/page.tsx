"use client"

import { useState, useEffect } from "react"
import { Inbox, MapPin, Calendar, CheckCircle, XCircle, Clock, ExternalLink, Flame, Loader2, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function CreatorOffers() {
    const [offers, setOffers] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    const fetchOffers = async () => {
        setLoading(true)
        try {
            // This is a placeholder for the actual API call once DB is synced
            // For now, it will return the seed data if visible in the API
            const res = await fetch("/api/offers")
            const data = await res.json()
            setOffers(data || [])
        } catch (error) {
            console.error("Failed to fetch offers")
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchOffers()
    }, [])

    return (
        <div className="max-w-6xl mx-auto py-8 px-4 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-gradient-to-r from-[#1B3A6B] to-[#0A1628] p-10 rounded-[32px] text-white shadow-2xl relative overflow-hidden">
                <div className="relative z-10 space-y-2">
                    <h1 className="text-4xl font-heading font-black tracking-tight mb-2">Collaboration Inbox</h1>
                    <p className="text-indigo-100/70 text-lg font-medium">Manage your collaboration offers from top Indian brands.</p>
                </div>
                <div className="relative z-10 flex bg-white/10 p-1.5 rounded-2xl backdrop-blur-md border border-white/10 shadow-inner">
                    <button className="px-6 py-2.5 bg-white text-[#1B3A6B] font-black rounded-xl text-sm shadow-xl transition-all">All Offers</button>
                    <button className="px-6 py-2.5 text-indigo-100 font-bold hover:text-white transition-all text-sm">Active</button>
                </div>

                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#C9A84C]/20 rounded-full blur-[80px]" />
            </div>

            {loading ? (
                <div className="py-20 flex flex-col items-center justify-center bg-white rounded-[32px] border border-gray-100 border-dashed">
                    <Loader2 className="w-12 h-12 text-[#1B3A6B] animate-spin mb-4" />
                    <p className="text-gray-400 font-bold text-lg">Connecting to your secure inbox...</p>
                </div>
            ) : offers.length === 0 ? (
                <div className="bg-white rounded-[32px] p-24 text-center border border-gray-100 shadow-sm relative group overflow-hidden">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300 ring-8 ring-gray-50/50">
                        <Inbox className="w-12 h-12" />
                    </div>
                    <h3 className="text-3xl font-black text-[#1B3A6B] mb-3 tracking-tight">Your Inbox is Empty</h3>
                    <p className="text-gray-500 max-w-sm mx-auto font-medium text-lg mb-8 leading-relaxed">
                        Start posting your travel plans to the <Link href="/creator/travel-plans/new" className="text-[#1B3A6B] underline decoration-[#C9A84C] underline-offset-4 decoration-4 font-black">Opportunity Board</Link> to get your first collaboration!
                    </p>
                    <Link href="/creator/travel-plans/new" className="inline-flex items-center gap-2.5 bg-[#1B3A6B] hover:bg-[#0A1628] text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:shadow-blue-900/10 transition-all active:scale-95 group-hover:-translate-y-1">
                        Create Your First Plan <Calendar className="w-5 h-5" />
                    </Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {offers.map((offer) => (
                        <div key={offer.id} className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 relative overflow-hidden group">
                            {offer.isHotOffer && (
                                <div className="absolute top-0 right-0 bg-[#C9A84C] text-white px-5 py-2 font-black text-[10px] uppercase tracking-widest rounded-bl-[20px] shadow-lg flex items-center gap-2">
                                    <Flame className="w-4 h-4 fill-white" /> High-Value Offer
                                </div>
                            )}

                            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
                                <div className="flex items-center gap-8 shrink-0">
                                    <div className="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center text-[#1B3A6B] shadow-inner font-black text-3xl ring-4 ring-gray-50 border-2 border-white">
                                        {offer.businessProfile?.businessName?.substring(0, 1) || "B"}
                                    </div>
                                    <div className="space-y-1.5 flex flex-col">
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-2xl font-black text-[#1B3A6B] tracking-tight">{offer.businessProfile?.businessName}</h3>
                                            <span className="bg-green-50 text-green-600 font-bold px-2.5 py-1 rounded-lg text-[9px] uppercase border border-green-100">Verified Brand</span>
                                        </div>
                                        <p className="text-gray-400 font-bold text-sm flex items-center gap-2">
                                            <MapPin className="w-4 h-4" /> {offer.businessProfile?.city} · {offer.businessProfile?.industry}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex-1 max-w-lg bg-gray-50/10 p-6 rounded-3xl border border-gray-100 shadow-inner group-hover:bg-indigo-50/30 transition-colors">
                                    <div className="text-[10px] font-black uppercase text-[#1B3A6B] tracking-widest mb-3 opacity-60">Offer Brief</div>
                                    <p className="text-gray-600 text-sm font-medium leading-relaxed italic">
                                        "{offer.brief || "Looking for aesthetic reels showcasing our space during your trip. We prioritize high engagement content."}"
                                    </p>
                                </div>

                                <div className="flex items-center gap-12 shrink-0">
                                    <div className="text-right space-y-1.5">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">Proposed Budget</div>
                                        <div className="text-3xl font-black text-green-600 flex items-center gap-2">
                                            ₹{(offer.budget || 25000).toLocaleString('en-IN')}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <button className="p-4 bg-green-50 text-green-600 hover:bg-green-600 hover:text-white rounded-2xl transition-all shadow-sm active:scale-95 group/btn border border-green-100">
                                            <CheckCircle className="w-6 h-6" />
                                        </button>
                                        <button className="p-4 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-2xl transition-all shadow-sm active:scale-95 group/btn border border-red-100">
                                            <XCircle className="w-6 h-6" />
                                        </button>
                                        <button className="bg-[#1B3A6B] hover:bg-[#0A1628] text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-blue-900/10 transition-all flex items-center gap-2.5 active:scale-95">
                                            <MessageSquare className="w-5 h-5" /> Chat
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
