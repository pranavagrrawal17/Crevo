"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react"
import { NICHES, INDIAN_CITIES } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"

export default function CreatorSignup() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        username: "",
        city: "",
        niches: [] as string[],
        instagramHandle: "",
    })

    const handleNext = () => setStep(step + 1)
    const handleBack = () => setStep(step - 1)

    const toggleNiche = (niche: string) => {
        if (formData.niches.includes(niche)) {
            setFormData({ ...formData, niches: formData.niches.filter((n) => n !== niche) })
        } else if (formData.niches.length < 3) {
            setFormData({ ...formData, niches: [...formData.niches, niche] })
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await fetch("/api/auth/register/creator", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            })

            const data = await res.json()
            if (!res.ok) {
                alert(data.error || "Registration failed")
                return
            }

            const signInResult = await signIn("credentials", {
                email: formData.email,
                password: formData.password,
                redirect: false,
            })

            if (signInResult?.ok) {
                router.push("/creator")
            } else {
                alert("Registration succeeded, but auto-login failed. Please head to login page.")
                router.push("/login")
            }
        } catch (error) {
            console.error(error)
            alert("Something went wrong during registration")
        }
    }

    return (
        <div className="min-h-screen bg-[#F7F8FC] py-12 px-6">
            <div className="max-w-3xl mx-auto">
                <Link href="/signup" className="flex items-center gap-2 text-gray-500 hover:text-[#1B3A6B] mb-8 font-medium w-fit">
                    <ArrowLeft className="w-4 h-4" /> Back to roles
                </Link>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Progress Bar */}
                    <div className="bg-gray-50 px-8 py-4 border-b border-gray-100 flex justify-between items-center">
                        <span className="font-semibold text-[#1B3A6B]">Creator Registration</span>
                        <span className="text-sm font-medium text-gray-500">Step {step} of 3</span>
                    </div>
                    <div className="w-full bg-gray-200 h-1">
                        <div
                            className="bg-[#C9A84C] h-1 transition-all duration-300"
                            style={{ width: `${(step / 3) * 100}%` }}
                        />
                    </div>

                    <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); handleNext() }} className="p-8 md:p-12">

                        {/* Step 1: Basic Info */}
                        {step === 1 && (
                            <div className="space-y-6 animate-fade-in">
                                <div className="mb-8">
                                    <h2 className="text-3xl font-heading font-bold text-[#1B3A6B] mb-2">Create your account</h2>
                                    <p className="text-gray-500">Let's start with your basic details.</p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                                        <input
                                            type="text" required
                                            className="input-field" placeholder="Aarav Sharma"
                                            value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Creator Username</label>
                                        <input
                                            type="text" required
                                            className="input-field" placeholder="aarav_creates"
                                            value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                    <input
                                        type="email" required
                                        className="input-field" placeholder="hello@example.com"
                                        value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                                    <input
                                        type="password" required
                                        className="input-field" placeholder="Create a strong password"
                                        value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 2: Content Profile */}
                        {step === 2 && (
                            <div className="space-y-6 animate-fade-in">
                                <div className="mb-8">
                                    <h2 className="text-3xl font-heading font-bold text-[#1B3A6B] mb-2">Your Content</h2>
                                    <p className="text-gray-500">What kind of content do you create?</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                                        Select your niches (Up to 3)
                                    </label>
                                    <div className="flex flex-wrap gap-3">
                                        {NICHES.map(niche => {
                                            const isSelected = formData.niches.includes(niche.value)
                                            return (
                                                <button
                                                    key={niche.value}
                                                    type="button"
                                                    onClick={() => toggleNiche(niche.value)}
                                                    className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${isSelected
                                                        ? "bg-[#1B3A6B] text-white border-[#1B3A6B]"
                                                        : "bg-white text-gray-600 border-gray-200 hover:border-[#1B3A6B]"
                                                        }`}
                                                >
                                                    {niche.emoji} {niche.label}
                                                </button>
                                            )
                                        })}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6 pt-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Base City</label>
                                        <select
                                            required
                                            className="input-field bg-white"
                                            value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })}
                                        >
                                            <option value="">Select your city</option>
                                            {INDIAN_CITIES.map(city => (
                                                <option key={city} value={city}>{city}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Instagram Handle</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-3.5 text-gray-400 font-medium">@</span>
                                            <input
                                                type="text" required
                                                className="input-field pl-9" placeholder="username"
                                                value={formData.instagramHandle} onChange={e => setFormData({ ...formData, instagramHandle: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Social Account Connect */}
                        {step === 3 && (
                            <div className="space-y-8 animate-fade-in">
                                <div className="text-center mb-8">
                                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle2 className="w-10 h-10" />
                                    </div>
                                    <h2 className="text-3xl font-heading font-bold text-[#1B3A6B] mb-2">Almost there!</h2>
                                    <p className="text-gray-500 max-w-md mx-auto">
                                        Connect your social accounts to automatically calculate your Trending Score and verify your profile.
                                    </p>
                                </div>

                                <div className="space-y-4 max-w-md mx-auto">
                                    <button type="button" className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-pink-500 hover:bg-pink-50 transition-colors group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">IG</div>
                                            <span className="font-semibold text-gray-700 group-hover:text-pink-600">Connect Instagram</span>
                                        </div>
                                        <span className="text-sm font-medium text-gray-400">Required</span>
                                    </button>

                                    <button type="button" className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-red-500 hover:bg-red-50 transition-colors group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold">YT</div>
                                            <span className="font-semibold text-gray-700 group-hover:text-red-600">Connect YouTube</span>
                                        </div>
                                        <span className="text-sm font-medium text-gray-400">Optional</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="mt-12 pt-6 border-t border-gray-100 flex justify-between items-center">
                            {step > 1 ? (
                                <button type="button" onClick={handleBack} className="text-gray-500 font-semibold hover:text-[#1B3A6B] px-4 py-2">
                                    Back
                                </button>
                            ) : <div></div>}

                            <button type="submit" className="btn-primary flex items-center gap-2">
                                {step === 3 ? "Complete Registration" : "Continue"} {step !== 3 && <ArrowRight className="w-4 h-4" />}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
