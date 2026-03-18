import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { prisma } from "@/lib/prisma"
import { sendNotification } from "@/lib/notifications"

export async function POST(req: NextRequest) {
    const body = await req.text()
    const signature = req.headers.get("x-razorpay-signature")!

    const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
        .update(body)
        .digest("hex")

    if (signature !== expectedSignature) {
        return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
    }

    const event = JSON.parse(body)

    if (event.event === "payment.captured") {
        const { order_id, id: paymentId } = event.payload.payment.entity

        const payment = await prisma.payment.updateMany({
            where: { gatewayOrderId: order_id },
            data: {
                status: "COMPLETED",
                gatewayPaymentId: paymentId,
            },
        })

        // Update campaign payment status
        const updatedPayment = await prisma.payment.findFirst({
            where: { gatewayOrderId: order_id },
        })

        if (updatedPayment?.campaignId) {
            await prisma.campaign.update({
                where: { id: updatedPayment.campaignId },
                data: { paymentStatus: "COMPLETED" },
            })

            // Notify creator
            const campaign = await prisma.campaign.findUnique({
                where: { id: updatedPayment.campaignId },
                include: { creatorProfile: { include: { user: true } } },
            })

            if (campaign) {
                await sendNotification({
                    userId: campaign.creatorProfile.userId,
                    type: "PAYMENT_RECEIVED",
                    title: "Payment Received! 💰",
                    body: `₹${updatedPayment.amount} has been transferred for campaign completion`,
                    data: { campaignId: campaign.id },
                })
            }
        }
    }

    return NextResponse.json({ received: true })
}
