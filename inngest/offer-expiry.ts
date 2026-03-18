import { inngest } from "./client"
import { prisma } from "@/lib/prisma"
import { sendNotification } from "@/lib/notifications"

// Runs every hour
export const processExpiredOffers = inngest.createFunction(
    { id: "process-expired-offers" },
    { cron: "0 * * * *" },
    async ({ step }) => {
        const expiredOffers = await step.run("find-expired", async () => {
            return prisma.offer.findMany({
                where: {
                    status: "PENDING",
                    expiresAt: { lte: new Date() },
                },
                include: {
                    creatorProfile: { include: { user: true } },
                    businessProfile: { include: { user: true } },
                },
            })
        })

        for (const offer of expiredOffers) {
            await step.run(`expire-offer-${offer.id}`, async () => {
                await prisma.offer.update({
                    where: { id: offer.id },
                    data: { status: "EXPIRED" },
                })
                // Notify both parties
                await sendNotification({
                    userId: offer.businessProfile.userId,
                    type: "SYSTEM",
                    title: "Offer Expired",
                    body: `Your offer to ${offer.creatorProfile.displayName} has expired`,
                    data: { offerId: offer.id },
                })
            })
        }
    }
)
