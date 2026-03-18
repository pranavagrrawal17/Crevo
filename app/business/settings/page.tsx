"use client"

import { useState } from "react"
import { Bell, User, Lock, Building, CreditCard, Shield, Sliders, CheckCircle, Mail, AlertCircle } from "lucide-react"

export default function BusinessSettings() {
    const [activeTab, setActiveTab] = useState("profile")
    const [notifications, setNotifications] = useState({
        emailOffers: true,
        pushCampaigns: true,
        emailAnalytics: true,
    })

    const toggleNotification = (key: keyof typeof notifications) => {
        setNotifications({ ...notifications, [key]: !notifications[key] })
    }

    return (
        <div className="max-w-5xl mx-auto py-8">
            <h1 className="text-4xl font-heading font-black text-[#1B3A6B] mb-8 tracking-tight">Business Settings</h1>

            <div className="flex flex-col md:flex-row gap-8">
                <aside className="w-full md:w-64 space-y-2 shrink-0">
                    {[
                        { id: "profile", label: "Business Profile", icon: Building },
                        { id: "notifications", label: "Alerts & Notifications", icon: Bell },
                        { id: "security", label: "Team & Security", icon: Lock },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all text-sm ${activeTab === tab.id
                                    ? "bg-[#1B3A6B] text-white shadow-xl shadow-blue-900/10 scale-[1.02]"
                                    : "text-gray-500 hover:bg-gray-100/10 hover:text-[#1B3A6B]"
                                }`}
                        >
                            <tab.icon className="w-5 h-5" />
                            {tab.label}
                        </button>
                    ))}
                </aside>

                <main className="flex-1 bg-white rounded-[32px] border border-gray-100 shadow-2xl p-8 md:p-12 relative overflow-hidden">
                    {activeTab === "profile" && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div>
                                <h2 className="text-2xl font-black text-[#1B3A6B] mb-2 tracking-tight">Company Details</h2>
                                <p className="text-gray-500 font-medium">This information will be visible to creators when you send offers.</p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-[#1B3A6B] uppercase tracking-widest pl-1">Business Name</label>
                                    <input type="text" defaultValue="Acme Corp" className="input-field-new" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-[#1B3A6B] uppercase tracking-widest pl-1">Industry</label>
                                    <input type="text" defaultValue="Hospitality & Hotels" className="input-field-new" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-xs font-black text-[#1B3A6B] uppercase tracking-widest pl-1">Website URL</label>
                                    <input type="text" defaultValue="https://acmecorp.com" className="input-field-new" />
                                </div>
                            </div>

                            <button className="bg-[#1B3A6B] hover:bg-[#0A1628] text-white font-black px-10 py-4 rounded-2xl shadow-xl transition-all active:scale-95 text-sm">
                                Update Brand Profile
                            </button>
                        </div>
                    )}

                    {activeTab === "notifications" && (
                        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div>
                                <h2 className="text-2xl font-black text-[#1B3A6B] mb-2 tracking-tight">Alert Preferences</h2>
                                <p className="text-gray-500 font-medium">Choose how you want to be notified about creator responses and campaign milestones.</p>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { key: "emailOffers", title: "Offer Responses", desc: "Notify me when a creator accepts or declines an offer.", icon: Mail },
                                    { key: "pushCampaigns", title: "Campaign Alerts", desc: "Real-time updates on content submissions and deadlines.", icon: Sliders },
                                    { key: "emailAnalytics", title: "ROI Reports", desc: "Monthly performance summaries of all active campaigns.", icon: CheckCircle },
                                ].map((item) => (
                                    <div key={item.key} className="flex items-center justify-between p-6 bg-gray-50/50 rounded-3xl border border-gray-100 hover:bg-white hover:shadow-lg transition-all group">
                                        <div className="flex items-center gap-5">
                                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#1B3A6B] shadow-sm group-hover:bg-[#1B3A6B] group-hover:text-white transition-colors">
                                                <item.icon className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h4 className="font-black text-[#1B3A6B] text-lg leading-tight mb-1">{item.title}</h4>
                                                <p className="text-gray-500 text-sm font-medium">{item.desc}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => toggleNotification(item.key as any)}
                                            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all ring-offset-2 ring-[#1B3A6B]/20 focus:ring-2 ${notifications[item.key as keyof typeof notifications] ? "bg-[#1B3A6B]" : "bg-gray-200"
                                                }`}
                                        >
                                            <span
                                                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-all shadow-md ${notifications[item.key as keyof typeof notifications] ? "translate-x-6" : "translate-x-1"
                                                    }`}
                                            />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </main>
            </div>

            <style jsx>{`
                .input-field-new {
                    width: 100%;
                    padding: 1.25rem 1.5rem;
                    background: #F9FAFB;
                    border: 2px solid transparent;
                    border-radius: 20px;
                    font-weight: 600;
                    color: #1B3A6B;
                    transition: all 0.3s ease;
                    outline: none;
                }
                .input-field-new:focus {
                    background: white;
                    border-color: #1B3A6B;
                    box-shadow: 0 10px 40px -10px rgba(27, 58, 107, 0.15);
                }
            `}</style>
        </div>
    )
}
