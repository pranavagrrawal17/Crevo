import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { sendNotification } from "@/lib/notifications"
import { sendOfferEmail } from "@/lib/resend"
import { z } from "zod"

const createOfferSchema = z.object({
    creatorProfileId: z.string(),
    travelPlanId: z.string().optional(),
    contentTypes: z.array(z.string()).min(1),
    collabType: z.enum(["PAID", "BARTER", "PAID_AND_BARTER"]),
    budget: z.number().optional(),
    barterDescription: z.string().optional(),
    brief: z.string().optional(),
    briefFileUrl: z.string().optional(),
    preferredDates: z.object({
        from: z.string(),
        to: z.string(),
    }).optional(),
    deliverableDeadline: z.string().datetime().optional(),
})

export async function POST(req: NextRequest) {
    const session = await auth()
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const validated = createOfferSchema.parse(body)

    const businessProfile = await prisma.businessProfile.findUnique({
        where: { userId: session.user.id },
    })

    if (!businessProfile) {
        return NextResponse.json({ error: "Business profile not found" }, { status: 404 })
    }

    const creatorProfile = await prisma.creatorProfile.findUnique({
        where: { id: validated.creatorProfileId },
        include: { user: true },
    })

    if (!creatorProfile) {
        return NextResponse.json({ error: "Creator not found" }, { status: 404 })
    }

    // Check if hot offer (above market rate)
    const rateCard = await prisma.rateCard.findUnique({
        where: { creatorProfileId: validated.creatorProfileId },
    })
    const isHotOffer = validated.budget
        ? validated.budget > (rateCard?.instagramReel60s || 0) * 1.2
        : false

    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)

    const offer = await prisma.offer.create({
        data: {
            senderId: session.user.id,
            receiverId: creatorProfile.userId,
            businessProfileId: businessProfile.id,
            creatorProfileId: validated.creatorProfileId,
            travelPlanId: validated.travelPlanId,
            contentTypes: validated.contentTypes as any,
            collabType: validated.collabType as any,
            budget: validated.budget,
            barterDescription: validated.barterDescription,
            brief: validated.brief,
            briefFileUrl: validated.briefFileUrl,
            preferredDates: validated.preferredDates,
            deliverableDeadline: validated.deliverableDeadline
                ? new Date(validated.deliverableDeadline)
                : undefined,
            isHotOffer,
            expiresAt,
        },
    })

    // Update offer count on travel plan
    if (validated.travelPlanId) {
        await prisma.travelPlan.update({
            where: { id: validated.travelPlanId },
            data: { offerCount: { increment: 1 } },
        })
    }

    // Send in-app notification
    await sendNotification({
        userId: creatorProfile.userId,
        type: "NEW_OFFER",
        title: "New Collaboration Offer! 💰",
        body: `${businessProfile.businessName} sent you an offer${validated.travelPlanId ? " for your travel plan" : ""}`,
        data: { offerId: offer.id },
    })

    // Send email notification
    await sendOfferEmail({
        to: creatorProfile.user.email,
        creatorName: creatorProfile.displayName,
        businessName: businessProfile.businessName,
        offerId: offer.id,
        budget: validated.budget,
    })

    // Create message thread
    await prisma.messageThread.create({
        data: {
            offerId: offer.id,
            participant1Id: session.user.id,
            participant2Id: creatorProfile.userId,
        },
    })

    return NextResponse.json(offer, { status: 201 })
}
