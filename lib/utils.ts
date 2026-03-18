import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const COLORS = {
    primary: "#1B3A6B",
    primaryDark: "#0A1628",
    gold: "#C9A84C",
    goldLight: "#E8C96A",
    white: "#FFFFFF",
    surface: "#F7F8FC",
    border: "#E5E7EB",
    textPrimary: "#0D0D0D",
    textSecondary: "#6B7280",
    success: "#22C55E",
    warning: "#F59E0B",
    error: "#EF4444",
} as const

export const TRENDING_THRESHOLDS = {
    elite: 85,
    high: 70,
    medium: 50,
    low: 30,
} as const

export const INDIAN_CITIES = [
    "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai",
    "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Surat",
    "Lucknow", "Kanpur", "Nagpur", "Indore", "Thane",
    "Bhopal", "Visakhapatnam", "Pimpri-Chinchwad", "Patna",
    "Vadodara", "Goa", "Kochi", "Chandigarh", "Coimbatore",
    "Agra", "Nashik", "Faridabad", "Meerut", "Rajkot",
] as const

export const NICHES = [
    { value: "FOOD", label: "Food & Dining", emoji: "🍽️" },
    { value: "TRAVEL", label: "Travel", emoji: "✈️" },
    { value: "LIFESTYLE", label: "Lifestyle", emoji: "✨" },
    { value: "FITNESS", label: "Fitness & Wellness", emoji: "💪" },
    { value: "TECH", label: "Technology", emoji: "💻" },
    { value: "FASHION", label: "Fashion", emoji: "👗" },
    { value: "BEAUTY", label: "Beauty", emoji: "💄" },
    { value: "FINANCE", label: "Finance", emoji: "💰" },
    { value: "GAMING", label: "Gaming", emoji: "🎮" },
    { value: "EDUCATION", label: "Education", emoji: "📚" },
] as const

export const SUBSCRIPTION_PLANS = {
    business: {
        starter: { price: 1999, name: "Starter" },
        growth: { price: 4999, name: "Growth" },
        pro: { price: 9999, name: "Pro" },
    },
    creator: {
        free: { price: 0, name: "Free" },
        pro: { price: 999, name: "Creator Pro" },
    },
    manager: {
        starter: { price: 999, name: "Manager Starter" },
        pro: { price: 2499, name: "Manager Pro" },
    },
} as const
