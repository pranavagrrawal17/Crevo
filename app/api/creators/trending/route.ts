import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest) {
    try {
        const creators = await prisma.creatorProfile.findMany({
            include: {
                user: {
                    select: {
                        avatar: true
                    }
                }
            },
            orderBy: {
                trendingScore: 'desc'
            },
            take: 20
        })

        return NextResponse.json({ success: true, creators })
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}
