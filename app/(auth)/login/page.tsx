"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import Link from "next/link"
import { Mail, Lock, Loader2, AlertCircle } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

function LoginForm() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")
    const searchParams = useSearchParams()
    const urlError = searchParams.get("error")

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")
        const formData = new FormData(e.currentTarget)

        const result = await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            redirect: false,
        })

        if (result?.error) {
            setError("Invalid email or password. Please try again.")
            setIsLoading(false)
            return
        }

        // Fetch session to determine role-based redirect
        const sessionRes = await fetch("/api/auth/session")
        const session = await sessionRes.json()
        const role = session?.user?.role?.toLowerCase() ?? "creator"

        window.location.href = `/${role}`
    }

    const errorMessage = error || (urlError === "CredentialsSignin" ? "Invalid email or password." : urlError ? `Sign in error: ${urlError}` : "")

    return (
        <div className="min-h-screen flex">
            {/* Left side */}
            <div className="hidden lg:flex w-1/2 gradient-primary p-12 text-white flex-col justify-between">
                <div>
                    <Link href="/" className="text-3xl font-heading font-bold">CREVO</Link>
                    <div className="mt-2 text-blue-200">Where Creators and Opportunity Meet</div>
                </div>
                <div>
                    <h2 className="text-4xl font-heading font-bold mb-6 leading-tight">
                        Log in to manage your <span className="text-gradient-gold">campaigns</span> and <span className="text-gradient-gold">deals</span>.
                    </h2>
                    <p className="text-blue-100 text-lg max-w-md">
                        Join the fastest-growing network of Indian brands and verified creators driving real engagement.
                    </p>
                </div>
                <div className="text-sm text-blue-300">
                    © 2026 Crevo Technologies
                </div>
            </div>

            {/* Right side */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
                <div className="max-w-md w-full">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-heading font-bold text-[#1B3A6B] mb-2">Welcome back</h1>
                        <p className="text-gray-500">Sign in to your account to continue</p>
                    </div>

                    {/* Error Banner */}
                    {errorMessage && (
                        <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                            <AlertCircle className="w-5 h-5 flex-shrink-0" />
                            <span className="text-sm font-medium">{errorMessage}</span>
                        </div>
                    )}

                    <div className="space-y-4 mb-8">
                        <button
                            onClick={() => signIn("google", { callbackUrl: "/creator" })}
                            className="w-full flex items-center justify-center py-3 px-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors gap-3 font-medium"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.67 15.63 16.89 16.79 15.72 17.57V20.31H19.28C20.81 18.9 22.56 16.5 22.56 12.25Z" fill="#4285F4" />
                                <path d="M12 23C14.97 23 17.34 22.02 19.28 20.31L15.72 17.57C14.67 18.27 13.43 18.7 12 18.7C9.27 18.7 6.96 16.86 6.13 14.39H2.47V17.23C4.23 20.72 7.82 23 12 23Z" fill="#34A853" />
                                <path d="M6.13 14.39C5.92 13.76 5.8 13.09 5.8 12.4C5.8 11.71 5.92 11.04 6.13 10.41V7.57H2.47C1.74 9.02 1.33 10.66 1.33 12.4C1.33 14.14 1.74 15.78 2.47 17.23L6.13 14.39Z" fill="#FBBC05" />
                                <path d="M12 5.8C13.61 5.8 15.06 6.35 16.2 7.43L19.4 4.23C17.34 2.3 14.97 1.1 12 1.1C7.82 1.1 4.23 3.38 2.47 6.83L6.13 9.67C6.96 7.2 9.27 5.8 12 5.8Z" fill="#EA4335" />
                            </svg>
                            Continue with Google
                        </button>
                    </div>

                    <div className="relative mb-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white text-gray-500">Or continue with email</span>
                        </div>
                    </div>

                    <form onSubmit={onSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    autoComplete="email"
                                    className="pl-12 input-field"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-medium text-gray-700">Password</label>
                                <Link href="/forgot-password" className="text-sm font-medium text-[#C9A84C] hover:text-[#1B3A6B]">
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    autoComplete="current-password"
                                    className="pl-12 input-field"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3.5 px-4 bg-[#1B3A6B] hover:bg-[#0A1628] text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                        >
                            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Sign in"}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-gray-600">
                        Don't have an account?{" "}
                        <Link href="/signup" className="text-[#1B3A6B] font-bold hover:underline">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default function LoginPage() {
    return (
        <Suspense>
            <LoginForm />
        </Suspense>
    )
}
