import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import Razorpay from "razorpay"
import { prisma } from "@/lib/prisma"

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || "dummy",
    key_secret: process.env.RAZORPAY_KEY_SECRET || "dummy",
})

export async function POST(req: NextRequest) {
    const session = await auth()
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { amount, campaignId, currency = "INR" } = await req.json()

    const order = await razorpay.orders.create({
        amount: amount * 100, // Razorpay expects paise
        currency,
        receipt: `crevo_${campaignId}_${Date.now()}`,
        notes: { campaignId, userId: session.user.id },
    })

    // Store pending payment
    await prisma.payment.create({
        data: {
            userId: session.user.id,
            campaignId,
            amount,
            currency,
            gateway: "RAZORPAY",
            gatewayOrderId: order.id,
            status: "PENDING",
        },
    })

    return NextResponse.json({
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    })
}
