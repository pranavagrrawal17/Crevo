import { inngest } from "./client"
import { prisma } from "@/lib/prisma"
import { calculateTrendingScore } from "@/lib/trending-score"

// Runs every Monday at 9AM IST
export const updateTrendingScores = inngest.createFunction(
    { id: "update-trending-scores" },
    { cron: "0 3 * * 1" }, // 9AM IST = 3:30AM UTC
    async ({ step }) => {
        const creators = await step.run("fetch-creators", async () => {
            return prisma.creatorProfile.findMany({
                where: { isProfileComplete: true },
                select: { id: true },
            })
        })

        for (const creator of creators) {
            await step.run(`calculate-score-${creator.id}`, async () => {
                await calculateTrendingScore(creator.id)
            })
        }

        // Update ranks within each city+niche combination
        await step.run("update-ranks", async () => {
            const creators = await prisma.creatorProfile.findMany({
                orderBy: { trendingScore: "desc" },
                select: { id: true, city: true, niches: true, trendingScore: true },
            })

            for (let i = 0; i < creators.length; i++) {
                await prisma.creatorProfile.update({
                    where: { id: creators[i].id },
                    data: { trendingRank: i + 1 },
                })
            }
        })

        return { updated: creators.length }
    }
)
