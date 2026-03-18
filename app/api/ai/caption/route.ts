import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"
import { z } from "zod"

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

const schema = z.object({
    niche: z.string().min(1),
    platform: z.string().default("INSTAGRAM"),
    tone: z.string().default("casual"),
    keywords: z.string().optional(),
    businessName: z.string().optional(),
    businessType: z.string().optional(),
    city: z.string().optional(),
    imageDescription: z.string().optional(),
    language: z.string().optional().default("english"),
    postType: z.string().optional(),
})

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const validated = schema.parse(body)

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 500 })
        }

        const prompt = `You are a top social media content creator in India. Generate 1 amazing Instagram caption for:

Niche: ${validated.niche}
Tone: ${validated.tone}
Platform: ${validated.platform}
${validated.keywords ? `Keywords/Context: ${validated.keywords}` : ""}
${validated.businessName ? `Business: ${validated.businessName}` : ""}
${validated.city ? `City: ${validated.city}` : ""}

Write a caption that:
- Is engaging, relatable, and viral-worthy for Indian audiences
- Has a hook in the first line 
- Includes a call to action
- Has 20-25 relevant hashtags (mix of popular and niche)
- Uses 3-5 relevant emojis naturally

Return ONLY the complete caption text with hashtags, nothing else.`

        const completion = await openai.chat.completions.create({
            model: process.env.OPENAI_MODEL || "gpt-4o",
            messages: [{ role: "user", content: prompt }],
            max_tokens: 800,
        })

        const caption = completion.choices[0].message.content || ""
        return NextResponse.json({ caption })
    } catch (error: any) {
        console.error("[AI Caption Error]", error)
        return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 })
    }
}
