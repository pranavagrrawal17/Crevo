import { Resend } from "resend"

const resendUrl = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "hello@crevo.in"

export async function sendOfferEmail({
    to,
    creatorName,
    businessName,
    offerId,
    budget,
}: {
    to: string
    creatorName: string
    businessName: string
    offerId: string
    budget?: number
}) {
    if (!resendUrl) {
        console.warn("⚠️ Resend not configured. Skipped email to:", to)
        return
    }

    try {
        const { data, error } = await resendUrl.emails.send({
            from: FROM_EMAIL,
            to,
            subject: `New collaboration offer from ${businessName}! 💰`,
            html: `
        <div>
          <h2>New Offer, ${creatorName}! 🎉</h2>
          <p><strong>${businessName}</strong> has sent you a collaboration offer${budget ? ` worth ₹${budget}` : ""}.</p>
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/creator/offers/${offerId}">View Offer & Respond</a>
        </div>
      `,
        })

        if (error) {
            console.error("Resend error:", error)
        }
    } catch (error) {
        console.error("Failed to send offer email:", error)
    }
}
