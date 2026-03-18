"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Building, CheckCircle2 } from "lucide-react"
import { INDIAN_CITIES } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"

export default function BusinessSignup() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        businessName: "",
        contactName: "",
        email: "",
        password: "",
        industry: "",
        city: "",
    })

    const INDUSTRIES = [
        "Hospitality & Hotels", "Restaurants & Cafes", "Fashion & Apparel",
        "Tech & Electronics", "Health & Wellness", "Beauty & Cosmetics",
        "Travel & Tourism", "Education", "Real Estate", "Other"
    ]

    const handleNext = () => setStep(step + 1)
    const handleBack = () => setStep(step - 1)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await fetch("/api/auth/register/business", {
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
                router.push("/business")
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
                        <span className="font-semibold text-[#1B3A6B]">Brand/Business Registration</span>
                        <span className="text-sm font-medium text-gray-500">Step {step} of 3</span>
                    </div>
                    <div className="w-full bg-gray-200 h-1">
                        <div
                            className="bg-[#C9A84C] h-1 transition-all duration-300"
                            style={{ width: `${(step / 3) * 100}%` }}
                        />
                    </div>

                    <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); handleNext() }} className="p-8 md:p-12">

                        {/* Step 1: Company Profile */}
                        {step === 1 && (
                            <div className="space-y-6 animate-fade-in">
                                <div className="mb-8">
                                    <div className="w-16 h-16 bg-[#1B3A6B]/10 rounded-2xl flex items-center justify-center mb-6 text-[#1B3A6B]">
                                        <Building className="w-8 h-8" />
                                    </div>
                                    <h2 className="text-3xl font-heading font-bold text-[#1B3A6B] mb-2">About your company</h2>
                                    <p className="text-gray-500">Provide the details of the business you are representing.</p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Registered Business Name</label>
                                        <input
                                            type="text" required
                                            className="input-field" placeholder="Acme Corp"
                                            value={formData.businessName} onChange={e => setFormData({ ...formData, businessName: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Primary City</label>
                                        <select
                                            required
                                            className="input-field bg-white"
                                            value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })}
                                        >
                                            <option value="">Select city</option>
                                            {INDIAN_CITIES.map(city => (
                                                <option key={city} value={city}>{city}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Industry / Sector</label>
                                    <select
                                        required
                                        className="input-field bg-white"
                                        value={formData.industry} onChange={e => setFormData({ ...formData, industry: e.target.value })}
                                    >
                                        <option value="">Select industry</option>
                                        {INDUSTRIES.map(i => (
                                            <option key={i} value={i}>{i}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Contact Info */}
                        {step === 2 && (
                            <div className="space-y-6 animate-fade-in">
                                <div className="mb-8">
                                    <h2 className="text-3xl font-heading font-bold text-[#1B3A6B] mb-2">Account setup</h2>
                                    <p className="text-gray-500">Who will be the primary administrator?</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Person Name</label>
                                    <input
                                        type="text" required
                                        className="input-field" placeholder="John Doe"
                                        value={formData.contactName} onChange={e => setFormData({ ...formData, contactName: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Work Email Address</label>
                                    <input
                                        type="email" required
                                        className="input-field" placeholder="john@acmecorp.com"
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

                        {/* Step 3: Brand Setup */}
                        {step === 3 && (
                            <div className="space-y-8 animate-fade-in">
                                <div className="text-center mb-8">
                                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle2 className="w-10 h-10" />
                                    </div>
                                    <h2 className="text-3xl font-heading font-bold text-[#1B3A6B] mb-2">Ready to grow?</h2>
                                    <p className="text-gray-500 max-w-md mx-auto">
                                        You're about to get access to over 15,000 verified creators eager to collaborate with brands like yours.
                                    </p>
                                </div>

                                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                                    <h3 className="font-semibold text-[#1B3A6B] mb-4">What happens next:</h3>
                                    <ul className="space-y-3">
                                        <li className="flex gap-3 items-start">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-sm font-bold">1</div>
                                            <span className="text-gray-600">Complete your brand profile to attract top creators.</span>
                                        </li>
                                        <li className="flex gap-3 items-start">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-sm font-bold">2</div>
                                            <span className="text-gray-600">Fund your wallet securely via Razorpay to escrow collab payments.</span>
                                        </li>
                                        <li className="flex gap-3 items-start">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-sm font-bold">3</div>
                                            <span className="text-gray-600">Send offers and watch your engagement skyrocket!</span>
                                        </li>
                                    </ul>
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
                                {step === 3 ? "Create Brand Account" : "Continue"} {step !== 3 && <ArrowRight className="w-4 h-4" />}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
