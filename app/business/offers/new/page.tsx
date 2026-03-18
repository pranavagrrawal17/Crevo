"use client"

import { useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Send, DollarSign, Calendar, MessageSquare, Loader2, Sparkles, AlertCircle, FileText } from "lucide-react"
import { toast } from "sonner"

function SendOfferForm() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const creatorId = searchParams.get("creatorId") || ""
    const planId = searchParams.get("planId") || ""
    const creatorName = searchParams.get("name") || "Creator"

    const [loading, setLoading] = useState(false)
    const [budget, setBudget] = useState(15000)
    const [collabType, setCollabType] = useState("PAID")

    const handleSend = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)

        const formData = new FormData(e.currentTarget)
        const data = {
            creatorProfileId: creatorId,
            travelPlanId: planId,
            budget: Number(formData.get("budget")),
            collabType: formData.get("collabType"),
            brief: formData.get("brief"),
            contentTypes: ["INSTAGRAM_REEL", "INSTAGRAM_STORY"],
        }

        try {
            const res = await fetch("/api/offers", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            })

            if (res.ok) {
                toast.success(`Offer sent successfully to ${creatorName}!`)
                router.push("/business/search/travels")
            } else {
                toast.error("Failed to send offer. Make sure you are logged in as a Business.")
            }
        } catch (error) {
            toast.error("Network error. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-3xl mx-auto py-12 px-4">
            <div className="bg-white rounded-[40px] border border-gray-100 shadow-2xl overflow-hidden relative">
                <div className="bg-gradient-to-r from-[#1B3A6B] to-[#0A1628] p-10 text-white relative">
                    <h1 className="text-4xl font-heading font-black mb-2 flex items-center gap-3 tracking-tight">
                        <Sparkles className="w-10 h-10 text-[#C9A84C] animate-pulse" /> Send Collaboration Offer
                    </h1>
                    <p className="text-indigo-100/70 text-lg font-medium">To: <span className="text-white font-black underline decoration-[#C9A84C] decoration-4 underline-offset-4">{creatorName}</span></p>

                    <div className="absolute top-1/2 right-10 -translate-y-1/2 opacity-10 pointer-events-none">
                        <Send size={150} />
                    </div>
                </div>

                <form onSubmit={handleSend} className="p-10 space-y-10">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <label className="flex items-center gap-2 text-xs font-black text-[#1B3A6B] uppercase tracking-[0.2em] pl-1">
                                <DollarSign className="w-4 h-4" /> Proposed Budget (₹)
                            </label>
                            <input
                                name="budget"
                                type="number"
                                value={budget}
                                onChange={(e) => setBudget(Number(e.target.value))}
                                className="w-full bg-gray-50 p-5 rounded-[24px] font-black text-[#1B3A6B] text-2xl border-2 border-transparent focus:border-[#C9A84C] focus:bg-white transition-all outline-none shadow-inner"
                            />
                            <p className="text-[10px] text-gray-400 font-bold px-4">Recommended for this creator: ₹12,000 - ₹18,000</p>
                        </div>

                        <div className="space-y-4">
                            <label className="flex items-center gap-2 text-xs font-black text-[#1B3A6B] uppercase tracking-[0.2em] pl-1">
                                <Calendar className="w-4 h-4" /> Collaboration Type
                            </label>
                            <select
                                name="collabType"
                                value={collabType}
                                onChange={(e) => setCollabType(e.target.value)}
                                className="w-full bg-gray-50 p-5 rounded-[24px] font-black text-[#1B3A6B] text-xl border-2 border-transparent focus:border-[#C9A84C] focus:bg-white transition-all outline-none cursor-pointer shadow-inner"
                            >
                                <option value="PAID">Paid Only</option>
                                <option value="BARTER">Barter Only</option>
                                <option value="PAID_AND_BARTER">Paid & Barter</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-xs font-black text-[#1B3A6B] uppercase tracking-[0.2em] pl-1">
                            <FileText className="w-4 h-4" /> Campaign Brief & Deliverables
                        </label>
                        <textarea
                            name="brief"
                            required
                            rows={5}
                            placeholder="Describe your goals, required reels/stories, and key brand messages for this collaboration."
                            className="w-full bg-gray-50 p-6 rounded-[32px] font-bold text-[#1B3A6B] text-lg border-2 border-transparent focus:border-[#C9A84C] focus:bg-white transition-all outline-none resize-none shadow-inner leading-relaxed"
                        />
                    </div>

                    <div className="bg-blue-50/50 p-6 rounded-3xl flex items-start gap-4 border border-blue-100 text-blue-800 text-sm font-medium leading-relaxed shadow-sm">
                        <AlertCircle className="w-6 h-6 text-[#1B3A6B] shrink-0 mt-0.5" />
                        By sending this offer, we will create a secure chat room with {creatorName} and notify them instantly via email and push notification.
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#1B3A6B] hover:bg-[#0A1628] text-white py-6 rounded-[32px] font-black text-xl transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-95 disabled:opacity-70 group shadow-blue-900/20"
                    >
                        {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                        {loading ? "Sending Secure Offer..." : `Send Offer to ${creatorName}`}
                    </button>

                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="w-full py-4 text-gray-400 font-bold hover:text-[#1B3A6B] transition-colors text-sm"
                    >
                        Discard and Go Back
                    </button>
                </form>
            </div>
        </div>
    )
}

export default function NewOfferPage() {
    return (
        <Suspense fallback={
            <div className="h-screen flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-[#1B3A6B] animate-spin" />
            </div>
        }>
            <SendOfferForm />
        </Suspense>
    )
}
