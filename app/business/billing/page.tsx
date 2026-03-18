"use client"

import { useState } from "react"
import { Check, CreditCard, Shield, Zap, Star, LayoutDashboard, Crown, Loader2 } from "lucide-react"

export default function BusinessBilling() {
    const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly")

    const plans = [
        {
            name: "Starter",
            price: billingCycle === "monthly" ? "1,999" : "1,499",
            desc: "Perfect for local cafes and small boutiques starting their journey.",
            icon: Zap,
            color: "text-blue-500",
            bg: "bg-blue-50",
            features: [
                "5 Creator Discoveries / month",
                "Basic Search Filters",
                "Email Support",
                "Standard Offer Templates"
            ]
        },
        {
            name: "Growth",
            price: billingCycle === "monthly" ? "4,999" : "3,999",
            desc: "For growing brands looking to scale their creator collaborations.",
            icon: Star,
            color: "text-[#C9A84C]",
            bg: "bg-amber-50",
            featured: true,
            features: [
                "Unlimited Discoveries",
                "Advanced Niche Filters",
                "Priority Support",
                "Hot Offer Priority",
                "Analytics Dashboard"
            ]
        },
        {
            name: "Enterprise",
            price: billingCycle === "monthly" ? "9,999" : "7,999",
            desc: "Full suite for agencies and large D2C brands.",
            icon: Crown,
            color: "text-purple-600",
            bg: "bg-purple-50",
            features: [
                "Multi-user Management",
                "Dedicated Campaign Manager",
                "Custom Contract Builder",
                "API Access",
                "ROI Tracking Suite"
            ]
        }
    ]

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 space-y-12">
            <div className="text-center space-y-4">
                <h1 className="text-5xl font-heading font-black text-[#1B3A6B] tracking-tight">Simple, Transparent Pricing</h1>
                <p className="text-gray-500 text-xl font-medium max-w-2xl mx-auto">Choose the plan that fits your brand's growth. Scale your creator marketing with ease.</p>

                {/* Billing Toggle */}
                <div className="flex items-center justify-center gap-6 mt-10">
                    <span className={`text-sm font-black ${billingCycle === "monthly" ? "text-[#1B3A6B]" : "text-gray-400"}`}>Monthly</span>
                    <button
                        onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
                        className="relative h-8 w-16 bg-gray-200 rounded-full transition-all"
                    >
                        <div className={`absolute top-1 h-6 w-6 rounded-full bg-[#1B3A6B] transition-all ${billingCycle === "yearly" ? "left-9" : "left-1"}`} />
                    </button>
                    <div className="flex items-center gap-2">
                        <span className={`text-sm font-black ${billingCycle === "yearly" ? "text-[#1B3A6B]" : "text-gray-400"}`}>Yearly</span>
                        <span className="bg-green-100 text-green-600 text-[10px] font-black px-2 py-1 rounded-full border border-green-100 uppercase tracking-widest">Save 20%</span>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        className={`relative bg-white rounded-[40px] border-2 transition-all duration-500 p-10 flex flex-col hover:shadow-2xl hover:-translate-y-2 ${plan.featured ? "border-[#C9A84C] scale-105 shadow-2xl z-10" : "border-gray-50"
                            }`}
                    >
                        {plan.featured && (
                            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#C9A84C] text-white px-6 py-2 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-lg"> Most Popular </div>
                        )}

                        <div className={`${plan.bg} ${plan.color} w-16 h-16 rounded-3xl flex items-center justify-center mb-8 shadow-inner`}>
                            <plan.icon size={32} />
                        </div>

                        <h3 className="text-3xl font-black text-[#1B3A6B] tracking-tight mb-3">{plan.name}</h3>
                        <p className="text-gray-400 font-bold text-sm leading-relaxed mb-8">{plan.desc}</p>

                        <div className="flex items-baseline gap-2 mb-10">
                            <span className="text-5xl font-black text-[#1B3A6B]">₹{plan.price}</span>
                            <span className="text-gray-400 font-bold">/mo</span>
                        </div>

                        <div className="space-y-4 mb-12 flex-1">
                            {plan.features.map(feat => (
                                <div key={feat} className="flex items-center gap-3">
                                    <div className={`rounded-full p-1 ${plan.featured ? "bg-amber-100 text-[#C9A84C]" : "bg-gray-100 text-gray-500"}`}>
                                        <Check size={14} className="stroke-[4px]" />
                                    </div>
                                    <span className="text-gray-600 font-bold text-sm">{feat}</span>
                                </div>
                            ))}
                        </div>

                        <button className={`w-full py-5 rounded-[24px] font-black text-lg transition-all shadow-xl active:scale-95 ${plan.featured
                                ? "bg-[#C9A84C] hover:bg-[#E8C96A] text-white shadow-amber-900/10"
                                : "bg-[#1B3A6B] hover:bg-[#0A1628] text-white shadow-blue-900/10"
                            }`}>
                            Get {plan.name}
                        </button>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-[40px] border border-gray-100 p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="space-y-3 max-w-xl">
                    <h2 className="text-3xl font-black text-[#1B3A6B] tracking-tight">Need a custom enterprise solution?</h2>
                    <p className="text-gray-500 font-medium text-lg">Our team can help you build a bespoke plan that meets your brand's unique needs. Including custom compliance and legal frameworks.</p>
                </div>
                <button className="bg-gray-50 hover:bg-gray-100 text-[#1B3A6B] font-black px-10 py-5 rounded-[24px] border-2 border-gray-100 transition-all text-lg shadow-inner">
                    Contact Enterprise Sales
                </button>
            </div>
        </div>
    )
}
