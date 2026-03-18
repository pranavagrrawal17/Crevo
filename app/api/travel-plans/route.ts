import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"
import { sendNotificationsToNearbyBusinesses } from "@/lib/notifications"

const createTravelPlanSchema = z.object({
    destination: z.string().min(2),
    destinationCity: z.string().min(2),
    destinationState: z.string().optional(),
    startDate: z.string().datetime(),
    endDate: z.string().datetime(),
    isApproxDates: z.boolean().default(false),
    lookingFor: z.array(z.string()).min(1),
    collabType: z.enum(["PAID", "BARTER", "PAID_AND_BARTER"]),
    minimumBudget: z.number().optional(),
    notes: z.string().max(500).optional(),
    contentPlanned: z.array(z.string()),
    visibility: z.string().default("public"),
})

export async function POST(req: NextRequest) {
    const session = await auth()
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const validated = createTravelPlanSchema.parse(body)

    const creatorProfile = await prisma.creatorProfile.findUnique({
        where: { userId: session.user.id },
    })

    if (!creatorProfile) {
        return NextResponse.json({ error: "Creator profile not found" }, { status: 404 })
    }

    const expiresAt = new Date(validated.startDate)

    const travelPlan = await prisma.travelPlan.create({
        data: {
            ...validated,
            contentPlanned: validated.contentPlanned as any,
            creatorProfileId: creatorProfile.id,
            expiresAt,
        },
    })

    // Notify relevant businesses in destination city
    await sendNotificationsToNearbyBusinesses({
        travelPlan,
        creatorProfile,
    })

    return NextResponse.json(travelPlan, { status: 201 })
}

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url)
    const city = searchParams.get("city")
    const niche = searchParams.get("niche")
    const status = searchParams.get("status") || "ACTIVE"
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "20")

    const where: any = { status }
    if (city) where.destinationCity = { contains: city, mode: "insensitive" }

    const [plans, total] = await Promise.all([
        prisma.travelPlan.findMany({
            where,
            include: {
                creatorProfile: {
                    include: {
                        user: { select: { name: true, avatar: true } },
                        socialAccounts: true,
                        rateCard: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.travelPlan.count({ where }),
    ])

    return NextResponse.json({
        plans,
        pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
}
