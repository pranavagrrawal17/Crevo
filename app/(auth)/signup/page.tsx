import Link from "next/link"
import { Building2, UserCircle, Briefcase } from "lucide-react"

export default function SignupRoleSelection() {
    return (
        <div className="min-h-screen bg-[#F7F8FC] flex flex-col items-center justify-center p-6">
            <div className="text-center mb-12">
                <Link href="/" className="text-3xl font-heading font-bold text-[#1B3A6B] block mb-4">CREVO</Link>
                <h1 className="text-4xl font-heading font-bold text-gray-900 mb-4">Join the Network</h1>
                <p className="text-xl text-gray-500">How would you like to use Crevo?</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-6xl w-full">
                <Link href="/signup/business" className="card-hover p-8 group flex flex-col h-full bg-white border-2 border-transparent hover:border-[#C9A84C]">
                    <div className="w-16 h-16 bg-[#1B3A6B]/10 rounded-2xl flex items-center justify-center mb-6 text-[#1B3A6B] group-hover:scale-110 transition-transform">
                        <Building2 className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold mb-3 text-gray-900">I'm a Business</h2>
                    <p className="text-gray-500 mb-8 flex-1">Find top creators, send collab offers, and manage campaigns effortlessly.</p>
                    <div className="font-semibold text-[#1B3A6B] group-hover:text-[#C9A84C] flex items-center gap-2">
                        Join as Business <span className="text-xl">→</span>
                    </div>
                </Link>

                <Link href="/signup/creator" className="card-hover p-8 group flex flex-col h-full bg-white border-2 border-transparent hover:border-[#C9A84C]">
                    <div className="w-16 h-16 bg-[#C9A84C]/10 rounded-2xl flex items-center justify-center mb-6 text-[#C9A84C] group-hover:scale-110 transition-transform">
                        <UserCircle className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold mb-3 text-gray-900">I'm a Creator</h2>
                    <p className="text-gray-500 mb-8 flex-1">Get discovered, post your travel plans, and receive paid collaboration offers.</p>
                    <div className="font-semibold text-[#1B3A6B] group-hover:text-[#C9A84C] flex items-center gap-2">
                        Join as Creator <span className="text-xl">→</span>
                    </div>
                </Link>

                <Link href="/signup/manager" className="card-hover p-8 group flex flex-col h-full bg-white border-2 border-transparent hover:border-[#C9A84C]">
                    <div className="w-16 h-16 bg-[#22C55E]/10 rounded-2xl flex items-center justify-center mb-6 text-[#22C55E] group-hover:scale-110 transition-transform">
                        <Briefcase className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold mb-3 text-gray-900">I'm a Manager</h2>
                    <p className="text-gray-500 mb-8 flex-1">Use AI tools to manage clients, scale your agency, and get Crevo certified.</p>
                    <div className="font-semibold text-[#1B3A6B] group-hover:text-[#C9A84C] flex items-center gap-2">
                        Join as Manager <span className="text-xl">→</span>
                    </div>
                </Link>
            </div>

            <div className="mt-12 text-gray-500">
                Already have an account? <Link href="/login" className="text-[#1B3A6B] font-bold hover:underline">Log in</Link>
            </div>
        </div>
    )
}
