"use client"

import { useState } from "react"
import { Bell, User, Lock, CreditCard, Shield, Sliders, CheckCircle, Smartphone, Mail, AlertCircle } from "lucide-react"

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("profile")
    const [notifications, setNotifications] = useState({
        emailOffers: true,
        pushOffers: false,
        emailAnalytics: true,
        whatsappMarketing: false,
    })

    const toggleNotification = (key: keyof typeof notifications) => {
        setNotifications({ ...notifications, [key]: !notifications[key] })
    }

    return (
        <div className="max-w-5xl mx-auto py-8">
            <h1 className="text-4xl font-heading font-black text-[#1B3A6B] mb-8 tracking-tight">Account Settings</h1>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Navigation */}
                <aside className="w-full md:w-64 space-y-2 shrink-0">
                    {[
                        { id: "profile", label: "Profile Information", icon: User },
                        { id: "notifications", label: "Notifications", icon: Bell },
                        { id: "security", label: "Security & Login", icon: Lock },
                        { id: "billing", label: "Billing & Plans", icon: CreditCard },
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

                {/* Content Area */}
                <main className="flex-1 bg-white rounded-[32px] border border-gray-100 shadow-2xl p-8 md:p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                        {activeTab === "profile" && <User size={200} />}
                        {activeTab === "notifications" && <Bell size={200} />}
                        {activeTab === "security" && <Lock size={200} />}
                        {activeTab === "billing" && <CreditCard size={200} />}
                    </div>

                    {/* Tab 1: Profile */}
                    {activeTab === "profile" && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div>
                                <h2 className="text-2xl font-black text-[#1B3A6B] mb-2 tracking-tight">Public Profile</h2>
                                <p className="text-gray-500 font-medium">Manage how you appear to others on the platform.</p>
                            </div>

                            <div className="flex items-center gap-6 pb-8 border-b border-gray-50">
                                <div className="w-24 h-24 bg-gradient-to-tr from-[#1B3A6B] to-[#C9A84C] rounded-full flex items-center justify-center text-white font-black text-2xl shadow-2xl ring-4 ring-white">
                                    A
                                </div>
                                <div>
                                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold px-5 py-2.5 rounded-xl transition-all text-sm mb-2">Change Avatar</button>
                                    <p className="text-xs text-gray-400 font-medium">Recommended: Square image, min 400x400px.</p>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-[#1B3A6B] uppercase tracking-widest pl-1">Full Name</label>
                                    <input type="text" defaultValue="Aarav Sharma" className="input-field-new" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-[#1B3A6B] uppercase tracking-widest pl-1">Public Display Email</label>
                                    <input type="email" defaultValue="aarav@crevo.com" className="input-field-new" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-xs font-black text-[#1B3A6B] uppercase tracking-widest pl-1">Location / Base City</label>
                                    <input type="text" defaultValue="Mumbai" className="input-field-new" />
                                </div>
                            </div>

                            <button className="bg-[#1B3A6B] hover:bg-[#0A1628] text-white font-black px-10 py-4 rounded-2xl shadow-xl transition-all active:scale-95 text-sm">
                                Save Profile Changes
                            </button>
                        </div>
                    )}

                    {/* Tab 2: Notifications */}
                    {activeTab === "notifications" && (
                        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div>
                                <h2 className="text-2xl font-black text-[#1B3A6B] mb-2 tracking-tight">Notification Preferences</h2>
                                <p className="text-gray-500 font-medium">Control what you want to be notified about and where.</p>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { key: "emailOffers", title: "Email Notifications", desc: "Get new collaboration offers directly in your inbox.", icon: Mail },
                                    { key: "pushOffers", title: "Push Notifications", desc: "Real-time updates in your browser for hot offers.", icon: Smartphone },
                                    { key: "emailAnalytics", title: "Weekly Trending Insights", desc: "Detailed breakdown of your score changes and performance.", icon: Sliders },
                                    { key: "whatsappMarketing", title: "WhatsApp Updates", desc: "Instant campaign milestone alerts on WhatsApp.", icon: CheckCircle },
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

                            <div className="bg-amber-50 rounded-2xl p-6 flex items-start gap-4 border border-amber-100 font-medium text-amber-800 text-sm leading-relaxed">
                                <AlertCircle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                                Important: We recommend keeping Email Notifications ON to never miss high-value collaboration opportunities with verified brands.
                            </div>
                        </div>
                    )}

                    {/* Tab 4: Billing (Simplified for now) */}
                    {activeTab === "billing" && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col items-center justify-center text-center">
                            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center text-[#1B3A6B] mb-6">
                                <CreditCard size={40} />
                            </div>
                            <h2 className="text-3xl font-black text-[#1B3A6B] tracking-tight">Billing & Plans</h2>
                            <p className="text-gray-500 max-w-sm mb-8 font-medium">You are currently on the <span className="text-[#1B3A6B] font-black underline decoration-indigo-200 underline-offset-4">Creator Free</span> plan. Upgrade to unlock direct brand pitches and advanced trending insights.</p>

                            <button className="bg-gradient-to-r from-[#1B3A6B] to-[#0A1628] hover:scale-105 text-[#C9A84C] font-black px-12 py-5 rounded-[24px] shadow-2xl transition-all shadow-blue-900/40 text-lg flex items-center gap-3 active:scale-95">
                                Upgrade to Creator Pro <Shield className="w-6 h-6" />
                            </button>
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
