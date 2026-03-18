"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MapPin, Calendar, Plus, Loader2, Sparkles } from "lucide-react"
import { INDIAN_CITIES, NICHES } from "@/lib/utils"
import { toast } from "sonner"

export default function NewTravelPlan() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [lookingFor, setLookingFor] = useState<string[]>([])
    const [inputValue, setInputValue] = useState("")

    const addTag = () => {
        if (inputValue && !lookingFor.includes(inputValue)) {
            setLookingFor([...lookingFor, inputValue])
            setInputValue("")
        }
    }

    const removeTag = (tag: string) => {
        setLookingFor(lookingFor.filter(t => t !== tag))
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)

        const formData = new FormData(e.currentTarget)
        const data = {
            destination: formData.get("destination"),
            destinationCity: formData.get("destinationCity"),
            startDate: new Date(formData.get("startDate") as string).toISOString(),
            endDate: new Date(formData.get("endDate") as string).toISOString(),
            lookingFor: lookingFor.length > 0 ? lookingFor : ["Cafes", "Hotels"],
            collabType: formData.get("collabType"),
            minimumBudget: Number(formData.get("minimumBudget")),
            notes: formData.get("notes"),
            contentPlanned: ["INSTAGRAM_REEL", "INSTAGRAM_STORY"], // Default
        }

        try {
            const res = await fetch("/api/travel-plans", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            })

            if (res.ok) {
                toast.success("Travel plan posted successfully!")
                router.push("/creator")
            } else {
                const err = await res.json()
                toast.error(err.error || "Failed to post plan")
            }
        } catch (error) {
            toast.error("Network error. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-3xl mx-auto py-8 px-4">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
                <div className="bg-gradient-to-r from-[#1B3A6B] to-[#0A1628] p-8 text-white">
                    <h1 className="text-3xl font-heading font-bold mb-2 flex items-center gap-3">
                        <Sparkles className="w-8 h-8 text-[#C9A84C]" /> Post Your Travel Plan
                    </h1>
                    <p className="text-indigo-100">Let businesses in your destination know you're coming and receive collaboration offers.</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Detailed Destination</label>
                            <input
                                name="destination"
                                placeholder="e.g. South Goa (Palolem & Agonda)"
                                required
                                className="input-field"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Base City</label>
                            <select name="destinationCity" required className="input-field bg-white">
                                <option value="">Select City</option>
                                {INDIAN_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Start Date</label>
                            <input name="startDate" type="date" required className="input-field" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">End Date</label>
                            <input name="endDate" type="date" required className="input-field" />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Collaboration Type</label>
                            <select name="collabType" required className="input-field bg-white">
                                <option value="PAID">Paid Only</option>
                                <option value="BARTER">Barter Only</option>
                                <option value="PAID_AND_BARTER">Paid & Barter</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Expected Min. Budget (₹)</label>
                            <input name="minimumBudget" type="number" placeholder="5000" className="input-field" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Looking for (e.g. Resorts, Rooftop Cafes)</label>
                        <div className="flex gap-2 mb-3">
                            <input
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                                placeholder="Type and press enter..."
                                className="input-field flex-1"
                            />
                            <button type="button" onClick={addTag} className="bg-[#1B3A6B] text-white px-4 rounded-xl flex items-center justify-center">
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {lookingFor.map(tag => (
                                <span key={tag} className="bg-indigo-50 text-[#1B3A6B] px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2 border border-indigo-100">
                                    {tag}
                                    <button type="button" onClick={() => removeTag(tag)} className="hover:text-red-500">×</button>
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Collaboration Notes / Travel Brief</label>
                        <textarea
                            name="notes"
                            rows={4}
                            placeholder="e.g. I am looking to showcase sustainable stays and hidden gems in Goa for my 245K travel-focused audience."
                            className="input-field resize-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#1B3A6B] hover:bg-[#0A1628] text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-3 disabled:opacity-70"
                    >
                        {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <MapPin className="w-6 h-6" />}
                        {loading ? "Posting to Board..." : "Post Travel Plan to Opportunity Board"}
                    </button>
                </form>
            </div>
        </div>
    )
}
