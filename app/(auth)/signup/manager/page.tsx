"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Briefcase, CheckCircle2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"

export default function ManagerSignup() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        agencyName: "",
        name: "",
        email: "",
        password: "",
    })

    const handleNext = () => setStep(step + 1)
    const handleBack = () => setStep(step - 1)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await fetch("/api/auth/register/manager", {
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
                router.push("/manager")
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
                        <span className="font-semibold text-[#1B3A6B]">Manager Registration</span>
                        <span className="text-sm font-medium text-gray-500">Step {step} of 2</span>
                    </div>
                    <div className="w-full bg-gray-200 h-1">
                        <div
                            className="bg-[#C9A84C] h-1 transition-all duration-300"
                            style={{ width: `${(step / 2) * 100}%` }}
                        />
                    </div>

                    <form onSubmit={step === 2 ? handleSubmit : (e) => { e.preventDefault(); handleNext() }} className="p-8 md:p-12">

                        {/* Step 1: Basic Info */}
                        {step === 1 && (
                            <div className="space-y-6 animate-fade-in">
                                <div className="mb-8">
                                    <div className="w-16 h-16 bg-[#22C55E]/10 rounded-2xl flex items-center justify-center mb-6 text-[#22C55E]">
                                        <Briefcase className="w-8 h-8" />
                                    </div>
                                    <h2 className="text-3xl font-heading font-bold text-[#1B3A6B] mb-2">Agency setup</h2>
                                    <p className="text-gray-500">Scale your agency management with AI.</p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Agency Name</label>
                                        <input
                                            type="text" required
                                            className="input-field" placeholder="Nexus Media"
                                            value={formData.agencyName} onChange={e => setFormData({ ...formData, agencyName: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Your Full Name</label>
                                        <input
                                            type="text" required
                                            className="input-field" placeholder="Priya Singh"
                                            value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Work Email Address</label>
                                    <input
                                        type="email" required
                                        className="input-field" placeholder="priya@nexus.com"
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

                        {/* Step 2: Confirmation */}
                        {step === 2 && (
                            <div className="space-y-8 animate-fade-in">
                                <div className="text-center mb-8">
                                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle2 className="w-10 h-10" />
                                    </div>
                                    <h2 className="text-3xl font-heading font-bold text-[#1B3A6B] mb-2">Automate everything.</h2>
                                    <p className="text-gray-500 max-w-md mx-auto">
                                        Get access to an AI-powered scheduler, auto-caption generator, and client management pipelines.
                                    </p>
                                </div>

                                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                                    <h3 className="font-semibold text-[#1B3A6B] mb-4">You'll be able to:</h3>
                                    <ul className="space-y-3">
                                        <li className="flex gap-3 items-start">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-sm font-bold">✓</div>
                                            <span className="text-gray-600">Represent multiple creators from one interface.</span>
                                        </li>
                                        <li className="flex gap-3 items-start">
                                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-sm font-bold">✓</div>
                                            <span className="text-gray-600">Track combined analytics via the central tracking dashboard.</span>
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
                                {step === 2 ? "Launch Agency Suite" : "Continue"} {step !== 2 && <ArrowRight className="w-4 h-4" />}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
