import { prisma } from "./prisma"

interface ScoreComponents {
    instagramScore: number   // 25 pts max
    youtubeScore: number     // 25 pts max
    engagementScore: number  // 20 pts max
    frequencyScore: number   // 15 pts max
    activityScore: number    // 15 pts max
}

export async function calculateTrendingScore(
    creatorProfileId: string
): Promise<ScoreComponents & { total: number }> {
    const creator = await prisma.creatorProfile.findUnique({
        where: { id: creatorProfileId },
        include: {
            socialAccounts: true,
            travelPlans: {
                where: { status: "ACTIVE" },
            },
        },
    })

    if (!creator) throw new Error("Creator not found")

    const instagram = creator.socialAccounts.find(
        (a) => a.platform === "INSTAGRAM"
    )
    const youtube = creator.socialAccounts.find(
        (a) => a.platform === "YOUTUBE"
    )

    // Instagram Score (0-25): based on follower growth rate
    let instagramScore = 0
    if (instagram) {
        const followers = Number(instagram.followerCount)
        if (followers > 1000000) instagramScore = 25
        else if (followers > 500000) instagramScore = 22
        else if (followers > 100000) instagramScore = 18
        else if (followers > 50000) instagramScore = 14
        else if (followers > 10000) instagramScore = 10
        else if (followers > 1000) instagramScore = 6
    }

    // YouTube Score (0-25): based on subscribers + views
    let youtubeScore = 0
    if (youtube) {
        const subs = Number(youtube.subscriberCount)
        const avgViews = youtube.avgViews
        if (subs > 1000000 || avgViews > 500000) youtubeScore = 25
        else if (subs > 500000 || avgViews > 100000) youtubeScore = 20
        else if (subs > 100000 || avgViews > 50000) youtubeScore = 15
        else if (subs > 10000 || avgViews > 10000) youtubeScore = 10
        else if (subs > 1000) youtubeScore = 5
    }

    // Engagement Score (0-20): cross-platform engagement rate
    let engagementScore = 0
    const engRate = Number(instagram?.engagementRate || 0)
    if (engRate > 6) engagementScore = 20
    else if (engRate > 4) engagementScore = 16
    else if (engRate > 2) engagementScore = 12
    else if (engRate > 1) engagementScore = 8
    else if (engRate > 0.5) engagementScore = 4

    // Frequency Score (0-15): posting consistency
    // Check recent posts in last 30 days
    const frequencyScore = 10 // Default, update with real data

    // Activity Score (0-15): platform activity
    let activityScore = 0
    if (creator.isProfileComplete) activityScore += 5
    if (creator.travelPlans.length > 0) activityScore += 5
    if (creator.responseRate > 80) activityScore += 3
    if (creator.totalCollaborations > 0) activityScore += 2

    const total = Math.min(
        100,
        instagramScore + youtubeScore + engagementScore +
        frequencyScore + activityScore
    )

    // Save to history
    await prisma.trendingScoreHistory.create({
        data: {
            creatorProfileId,
            score: total,
            instagramScore,
            youtubeScore,
            engagementScore,
            frequencyScore,
            activityScore,
        },
    })

    // Update creator profile
    await prisma.creatorProfile.update({
        where: { id: creatorProfileId },
        data: {
            trendingScore: total,
            lastScoreUpdate: new Date(),
        },
    })

    return {
        instagramScore,
        youtubeScore,
        engagementScore,
        frequencyScore,
        activityScore,
        total,
    }
}
