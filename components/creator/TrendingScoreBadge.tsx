"use client"
import { motion } from "framer-motion"
import { Flame } from "lucide-react"

interface TrendingScoreBadgeProps {
    score: number
    rank?: number
    category?: string
    weeklyChange?: number
    size?: "sm" | "md" | "lg"
    showBreakdown?: boolean
    breakdown?: {
        instagramScore: number
        youtubeScore: number
        engagementScore: number
        frequencyScore: number
        activityScore: number
    }
}

export function TrendingScoreBadge({
    score,
    rank,
    category,
    weeklyChange,
    size = "md",
    showBreakdown = false,
    breakdown,
}: TrendingScoreBadgeProps) {
    const circumference = 2 * Math.PI * 45
    const strokeDashoffset = circumference - (score / 100) * circumference

    return (
        <div className="flex flex-col items-center gap-2">
            {/* Circular Score */}
            <div className="relative">
                <svg width="120" height="120" className="-rotate-90">
                    <circle cx="60" cy="60" r="45" fill="none"
                        stroke="#E5E7EB" strokeWidth="8" />
                    <motion.circle
                        cx="60" cy="60" r="45" fill="none"
                        stroke="#C9A84C" strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.span
                        className="text-2xl font-bold text-[#1B3A6B]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        {score}
                    </motion.span>
                </div>
            </div>

            {/* Rank Badge */}
            {rank && category && (
                <div className="flex items-center gap-1 bg-amber-50 
          border border-amber-200 rounded-full px-3 py-1">
                    <Flame className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-semibold text-amber-700">
                        #{rank} {category}
                    </span>
                </div>
            )}

            {/* Weekly Change */}
            {weeklyChange !== undefined && (
                <span className={`text-sm font-medium ${weeklyChange > 0 ? "text-green-600" :
                        weeklyChange < 0 ? "text-red-500" : "text-gray-500"
                    }`}>
                    {weeklyChange > 0 ? `↑ +${weeklyChange}` :
                        weeklyChange < 0 ? `↓ ${weeklyChange}` : "→ No change"} this week
                </span>
            )}

            {/* Breakdown Bars */}
            {showBreakdown && breakdown && (
                <div className="w-full space-y-2 mt-2">
                    {[
                        { label: "Instagram Growth", value: breakdown.instagramScore, max: 25 },
                        { label: "YouTube Views", value: breakdown.youtubeScore, max: 25 },
                        { label: "Engagement Rate", value: breakdown.engagementScore, max: 20 },
                        { label: "Post Frequency", value: breakdown.frequencyScore, max: 15 },
                        { label: "Platform Activity", value: breakdown.activityScore, max: 15 },
                    ].map((item) => (
                        <div key={item.label} className="space-y-1">
                            <div className="flex justify-between text-xs text-gray-600">
                                <span>{item.label}</span>
                                <span>{item.value}/{item.max}</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-[#C9A84C] rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(item.value / item.max) * 100}%` }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
