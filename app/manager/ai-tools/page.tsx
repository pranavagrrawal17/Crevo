"use client"

import { useState } from "react"
import { Wand2, Loader2, Copy, Check, Sparkles } from "lucide-react"

export default function AITools() {
    const [activeTab, setActiveTab] = useState<"caption" | "reel">("caption")
    const [loading, setLoading] = useState(false)
    const [copied, setCopied] = useState(false)
    const [result, setResult] = useState("")

    const [captionForm, setCaptionForm] = useState({ niche: "", platform: "INSTAGRAM", tone: "casual", keywords: "" })
    const [reelForm, setReelForm] = useState({ productName: "", niche: "", duration: "30", callToAction: "" })

    const handleGenerate = async () => {
        setLoading(true)
        setResult("")
        try {
            const endpoint = activeTab === "caption" ? "/api/ai/caption" : "/api/ai/reel-script"
            const body = activeTab === "caption" ? captionForm : reelForm

            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            })
            const data = await res.json()
            console.log("[AI Tool Response]", data)
            if (data.error) throw new Error(data.error)
            setResult(data.caption || data.script || "No output generated.")
        } catch (e) {
            setResult("Error: Could not generate content. Please check your OpenAI API key.")
        }
        setLoading(false)
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(result)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const NICHES = ["Travel", "Food", "Fashion", "Tech", "Lifestyle", "Fitness"]
    const TONES = ["casual", "professional", "humorous", "inspiring", "luxury"]

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#1B3A6B] to-indigo-900 rounded-2xl p-8 text-white">
                <h1 className="text-3xl font-heading font-bold mb-2 flex items-center gap-3">
                    <Wand2 className="w-8 h-8 text-[#C9A84C]" /> AI Content Studio
                </h1>
                <p className="text-indigo-100">Generate high-converting captions and reel scripts for your clients using GPT-4o.</p>
            </div>

            {/* Tab Switcher */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex border-b border-gray-100">
                    {[
                        { key: "caption", label: "Caption Generator", desc: "Instagram / LinkedIn" },
                        { key: "reel", label: "Reel Script", desc: "Instagram / YouTube Shorts" },
                    ].map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => { setActiveTab(tab.key as any); setResult("") }}
                            className={`flex-1 p-6 text-left transition-colors ${activeTab === tab.key ? "bg-[#1B3A6B]/5 border-b-2 border-[#1B3A6B]" : "hover:bg-gray-50"}`}
                        >
                            <div className={`font-bold ${activeTab === tab.key ? "text-[#1B3A6B]" : "text-gray-700"}`}>{tab.label}</div>
                            <div className="text-sm text-gray-500">{tab.desc}</div>
                        </button>
                    ))}
                </div>

                <div className="p-8">
                    {activeTab === "caption" && (
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Niche</label>
                                <select className="input-field bg-white" value={captionForm.niche} onChange={e => setCaptionForm({ ...captionForm, niche: e.target.value })}>
                                    <option value="">Select niche</option>
                                    {NICHES.map(n => <option key={n} value={n}>{n}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Tone</label>
                                <select className="input-field bg-white" value={captionForm.tone} onChange={e => setCaptionForm({ ...captionForm, tone: e.target.value })}>
                                    {TONES.map(t => <option key={t} value={t} className="capitalize">{t}</option>)}
                                </select>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Keywords / Context</label>
                                <input type="text" className="input-field" placeholder="e.g. sunset beach, golden hour, vacation vibes" value={captionForm.keywords} onChange={e => setCaptionForm({ ...captionForm, keywords: e.target.value })} />
                            </div>
                        </div>
                    )}

                    {activeTab === "reel" && (
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Product / Topic Name</label>
                                <input type="text" className="input-field" placeholder="e.g. Neha's Cafe Goa" value={reelForm.productName} onChange={e => setReelForm({ ...reelForm, productName: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Duration</label>
                                <select className="input-field bg-white" value={reelForm.duration} onChange={e => setReelForm({ ...reelForm, duration: e.target.value })}>
                                    <option value="15">15 seconds</option>
                                    <option value="30">30 seconds</option>
                                    <option value="60">60 seconds</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Niche</label>
                                <select className="input-field bg-white" value={reelForm.niche} onChange={e => setReelForm({ ...reelForm, niche: e.target.value })}>
                                    <option value="">Select niche</option>
                                    {NICHES.map(n => <option key={n} value={n}>{n}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Call to Action</label>
                                <input type="text" className="input-field" placeholder="e.g. Follow for more travel content" value={reelForm.callToAction} onChange={e => setReelForm({ ...reelForm, callToAction: e.target.value })} />
                            </div>
                        </div>
                    )}

                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="mt-6 btn-primary flex items-center gap-2 disabled:opacity-60"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                        {loading ? "Generating..." : "Generate with AI"}
                    </button>
                </div>
            </div>

            {/* Output */}
            {result && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50">
                        <h3 className="font-bold text-[#1B3A6B]">Generated Output</h3>
                        <button onClick={handleCopy} className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#1B3A6B] bg-white border border-gray-200 px-3 py-2 rounded-lg transition-colors">
                            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                            {copied ? "Copied!" : "Copy"}
                        </button>
                    </div>
                    <div className="p-6 text-gray-800 leading-relaxed whitespace-pre-wrap font-medium">
                        {result}
                    </div>
                </div>
            )}
        </div>
    )
}
