import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { z } from "zod"

const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    username: z.string().min(3),
    city: z.string().min(2),
    niches: z.array(z.string()).min(1).max(3),
    instagramHandle: z.string().min(1),
})

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const validated = registerSchema.parse(body)

        // Check if user exists
        const existing = await prisma.user.findUnique({
            where: { email: validated.email }
        })

        if (existing) {
            return NextResponse.json({ error: "User already exists with this email" }, { status: 400 })
        }

        const passwordHash = await bcrypt.hash(validated.password, 12)

        // Initialize Creator
        const user = await prisma.user.create({
            data: {
                name: validated.name,
                email: validated.email,
                passwordHash,
                role: "CREATOR",
                city: validated.city,
                creatorProfile: {
                    create: {
                        username: validated.username,
                        displayName: validated.name,
                        city: validated.city,
                        niches: validated.niches as any,
                        socialAccounts: {
                            create: {
                                platform: "INSTAGRAM",
                                handle: validated.instagramHandle,
                                isConnected: false, // Wait for actual OAuth to verify
                            }
                        }
                    }
                }
            }
        })

        return NextResponse.json({ success: true, userId: user.id }, { status: 201 })
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: "Invalid data", details: error.errors }, { status: 400 })
        }
        console.error(error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
