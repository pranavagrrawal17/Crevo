import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { z } from "zod"

const registerSchema = z.object({
    businessName: z.string().min(2),
    contactName: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    industry: z.string().min(2),
    city: z.string().min(2),
})

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const validated = registerSchema.parse(body)

        const existing = await prisma.user.findUnique({
            where: { email: validated.email }
        })

        if (existing) {
            return NextResponse.json({ error: "Email already in use" }, { status: 400 })
        }

        const passwordHash = await bcrypt.hash(validated.password, 12)

        const user = await prisma.user.create({
            data: {
                name: validated.contactName,
                email: validated.email,
                passwordHash,
                role: "BUSINESS",
                city: validated.city,
                businessProfile: {
                    create: {
                        businessName: validated.businessName,
                        industry: validated.industry,
                        city: validated.city,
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
