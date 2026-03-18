"use client"

import { useState, useEffect } from "react"
import { HeartHandshake, TrendingUp, Search, Calendar, ChevronRight, Star, MapPin, Users, Award, ShieldCheck, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

// Note: Replace these with actual artifact paths in the final rendered version
const slides = [
  {
    image: "/assets/slide1.png",
    title: "Top Travel Creator",
    name: "Aisha Verma",
    stats: "2.4M Reach",
    niche: "Luxury Travel"
  },
  {
    image: "/assets/slide2.png",
    title: "Lifestyle Icon",
    name: "Sameer Malhotra",
    stats: "1.8M Reach",
    niche: "Urban Lifestyle"
  },
  {
    image: "/assets/slide3.png",
    title: "Best Collaboration",
    name: "Beachside Bliss x Taj",
    stats: "₹5L ROI",
    niche: "Hospitality"
  }
]

export default function LandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 py-5 px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-[#1B3A6B] rounded-xl">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black text-[#1B3A6B] tracking-tighter">CREVO</span>
        </div>

        <div className="hidden md:flex gap-10 items-center font-bold text-sm text-[#1B3A6B]/70">
          <Link href="#features" className="hover:text-[#1B3A6B] transition-colors">Platform</Link>
          <Link href="#creators" className="hover:text-[#1B3A6B] transition-colors">Top Creators</Link>
          <Link href="#solutions" className="hover:text-[#1B3A6B] transition-colors">Solutions</Link>
          <Link href="/login" className="hover:text-[#1B3A6B] transition-colors">Sign In</Link>
          <Link href="/signup" className="bg-[#1B3A6B] text-white px-6 py-3 rounded-2xl hover:bg-[#0A1628] transition-all shadow-lg hover:shadow-blue-900/20 active:scale-95">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero & Slider */}
      <section className="pt-32 pb-20 px-8 max-w-[1440px] mx-auto overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 space-y-10 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 bg-[#C9A84C]/10 border border-[#C9A84C]/20 px-5 py-2.5 rounded-full text-[#C9A84C] font-black text-xs uppercase tracking-widest shadow-sm"
            >
              <Award className="w-4 h-4" /> India's Most Trusted Creator Ecosystem
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-black text-[#1B3A6B] leading-[0.9] tracking-tighter"
            >
              Scale Your Brand <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B3A6B] to-[#C9A84C]">With the Elite.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-500 font-medium max-w-lg leading-relaxed"
            >
              The and-only platform where top-tier creators meet innovative brands. Automate your collaborations with AI-powered insights and real-time travel boards.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-5"
            >
              <Link href="/signup/business" className="bg-[#1B3A6B] text-white px-10 py-5 rounded-[24px] font-black text-lg shadow-2xl hover:shadow-[#1B3A6B]/40 transition-all flex items-center gap-3 hover:-translate-y-1 active:scale-95">
                For Brands <ArrowRight className="w-6 h-6 text-[#C9A84C]" />
              </Link>
              <Link href="/signup/creator" className="bg-white text-[#1B3A6B] border-2 border-[#1B3A6B]/10 px-10 py-5 rounded-[24px] font-black text-lg hover:border-[#1B3A6B] transition-all flex items-center gap-3 hover:-translate-y-1 active:scale-95">
                For Creators <Star className="w-6 h-6" />
              </Link>
            </motion.div>

            <div className="flex items-center gap-8 pt-6 border-t border-gray-100">
              <div>
                <div className="text-3xl font-black text-[#1B3A6B]">15K+</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Creators</div>
              </div>
              <div className="w-px h-10 bg-gray-100" />
              <div>
                <div className="text-3xl font-black text-[#1B3A6B]">₹10M+</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Payouts</div>
              </div>
              <div className="w-px h-10 bg-gray-100" />
              <div>
                <div className="text-3xl font-black text-[#1B3A6B]">92%</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">ROI Avg.</div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative h-[700px] w-full bg-gray-50 rounded-[64px] overflow-hidden shadow-2xl group">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <img
                  src={slides[currentSlide].image}
                  className="w-full h-full object-cover"
                  alt={slides[currentSlide].name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-12 left-12 text-white space-y-2">
                  <div className="inline-block bg-[#C9A84C] text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest mb-2 shadow-lg">
                    {slides[currentSlide].title}
                  </div>
                  <h3 className="text-5xl font-black tracking-tighter leading-tight drop-shadow-2xl">
                    {slides[currentSlide].name}
                  </h3>
                  <div className="flex gap-6 pt-2">
                    <div className="flex items-center gap-2 font-bold text-lg">
                      <TrendingUp className="w-5 h-5 text-[#C9A84C]" /> {slides[currentSlide].stats}
                    </div>
                    <div className="flex items-center gap-2 font-bold text-lg opacity-80">
                      <MapPin className="w-5 h-5" /> {slides[currentSlide].niche}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Custom Indicators */}
            <div className="absolute top-12 right-12 flex gap-3 z-20">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-12 h-1 rounded-full transition-all ${currentSlide === i ? "bg-white" : "bg-white/30"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Creators Board Section */}
      <section id="creators" className="py-32 bg-[#F7F8FC]">
        <div className="px-8 max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-16">
            <div className="space-y-4">
              <h2 className="text-6xl font-black text-[#1B3A6B] tracking-tighter">Elite Rank Board.</h2>
              <p className="text-xl text-gray-500 font-medium max-w-xl">
                Meet our highest-trending creators who are driving viral growth for Indian brands this month.
              </p>
            </div>
            <Link href="/business/search" className="inline-flex items-center gap-3 bg-[#1B3A6B] text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:shadow-blue-900/20 transition-all hover:-translate-y-1">
              Browse All Creators <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { name: "Aarav Sharma", reach: "1.2M+", niche: "Travel", score: 98, city: "Delhi", img: slides[0].image },
              { name: "Priya Fits", reach: "850K+", niche: "Fitness", score: 95, city: "Bangalore", img: slides[1].image },
              { name: "Rohan Vlogs", reach: "500K+", niche: "Food", score: 92, city: "Mumbai", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop" }
            ].map((creator, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[40px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all group"
              >
                <div className="h-64 relative overflow-hidden">
                  <img src={creator.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/20">
                    <TrendingUp className="w-4 h-4 text-[#C9A84C]" />
                    <span className="font-black text-[#1B3A6B]">{creator.score} Score</span>
                  </div>
                </div>
                <div className="p-8 space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-2xl font-black text-[#1B3A6B] tracking-tight">{creator.name}</h4>
                      <p className="text-gray-400 font-bold flex items-center gap-1.5 mt-1">
                        <MapPin className="w-4 h-4" /> {creator.city}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-black text-[#1B3A6B]">{creator.reach}</div>
                      <div className="text-[10px] uppercase tracking-widest font-black text-gray-400">Mo. Reach</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="bg-gray-50 px-4 py-2 rounded-xl text-xs font-black text-[#1B3A6B] capitalize">{creator.niche}</span>
                    <span className="bg-gray-50 px-4 py-2 rounded-xl text-xs font-black text-[#C9A84C]">Verified</span>
                  </div>
                  <Link href="/signup/business" className="block w-full text-center bg-[#1B3A6B]/5 hover:bg-[#1B3A6B] text-[#1B3A6B] hover:text-white py-4 rounded-2xl font-black transition-all">
                    View Full Profile
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1B3A6B] text-white py-32 px-8">
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-4 gap-20">
          <div className="md:col-span-2 space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-xl">
                <TrendingUp className="w-8 h-8 text-[#1B3A6B]" />
              </div>
              <span className="text-4xl font-black tracking-tighter">CREVO</span>
            </div>
            <p className="text-xl text-white/60 max-w-sm leading-relaxed font-bold">
              Revolutionizing how creators and brands grow together in the new digital economy.
            </p>
          </div>
          <div className="space-y-6">
            <h5 className="text-lg font-black text-[#C9A84C] uppercase tracking-widest">Platform</h5>
            <ul className="space-y-4 font-bold text-white/70">
              <li><Link href="#features">Opportunity Board</Link></li>
              <li><Link href="#creators">Rank Board</Link></li>
              <li><Link href="#solutions">AI Content Studio</Link></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h5 className="text-lg font-black text-[#C9A84C] uppercase tracking-widest">Company</h5>
            <ul className="space-y-4 font-bold text-white/70">
              <li><Link href="#">About Us</Link></li>
              <li><Link href="#">Contact</Link></li>
              <li><Link href="#">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1440px] mx-auto mt-32 pt-12 border-t border-white/10 text-center text-white/40 font-bold">
          © 2026 Crevo Technologies Pvt Ltd. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
