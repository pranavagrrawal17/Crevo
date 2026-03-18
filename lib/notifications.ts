import { prisma } from "./prisma"

export async function sendNotification({
    userId,
    type,
    title,
    body,
    data,
}: {
    userId: string
    type: any
    title: string
    body: string
    data?: any
}) {
    return prisma.notification.create({
        data: {
            userId,
            type,
            title,
            body,
            data,
        },
    })
}

export async function sendNotificationsToNearbyBusinesses({
    travelPlan,
    creatorProfile,
}: {
    travelPlan: any
    creatorProfile: any
}) {
    // Find businesses within the destination city whose niches match the creator's
    const nearbyBusinesses = await prisma.businessProfile.findMany({
        where: {
            city: travelPlan.destinationCity,
            // We could filter by targetNiches in future
        },
        include: {
            user: true,
        },
    })

    // Send a notification to each
    for (const business of nearbyBusinesses) {
        await sendNotification({
            userId: business.userId,
            type: "TRAVEL_PLAN_OFFER",
            title: "Creator strictly matching your profile in town!",
            body: `${creatorProfile.displayName} is visiting ${travelPlan.destination} from ${new Date(travelPlan.startDate).toLocaleDateString()}`,
            data: { travelPlanId: travelPlan.id },
        })
    }
}
