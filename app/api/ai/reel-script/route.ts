import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"
import { z } from "zod"

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

const schema = z.object({
    productName: z.string().min(1),
    niche: z.string().min(1),
    duration: z.string().default("30"),
    callToAction: z.string().optional(),
    // Legacy fields support
    topic: z.string().optional(),
    businessName: z.string().optional(),
    businessType: z.string().optional(),
    city: z.string().optional(),
    style: z.string().optional(),
})

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const validated = schema.parse(body)

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 500 })
        }

        const name = validated.productName || validated.businessName || "the product"
        const cta = validated.callToAction || "Follow for more"

        const prompt = `Create a ${validated.duration}-second Instagram Reel script for Indian social media.

Product/Topic: ${name}
Niche: ${validated.niche}
Duration: ${validated.duration} seconds
Call to Action: ${cta}

Write a complete, ready-to-shoot script with:

🎬 HOOK (0-3s): The scroll-stopping opening line + visual description
📸 SHOTS: 4-6 specific shots with exact actions, text overlays, and camera angles
🎯 CTA (last 5s): Call to action delivery
🎵 AUDIO VIBE: Describe the mood/style of background music
📝 ON-SCREEN TEXT: Key text overlays throughout

Make it viral, trendy, and perfect for Indian audiences. Write it as a clear production script that anyone can follow.`

        const completion = await openai.chat.completions.create({
            model: process.env.OPENAI_MODEL || "gpt-4o",
            messages: [{ role: "user", content: prompt }],
            max_tokens: 1200,
        })

        const script = completion.choices[0].message.content || ""
        return NextResponse.json({ script })
    } catch (error: any) {
        console.error("[AI Reel Script Error]", error)
        return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 })
    }
}
