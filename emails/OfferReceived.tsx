import {
    Body, Button, Container, Head, Heading,
    Hr, Html, Preview, Section, Text
} from "@react-email/components"

interface OfferReceivedEmailProps {
    creatorName: string
    businessName: string
    businessType: string
    offerAmount?: number
    offerLink: string
    expiresIn: string
}

export function OfferReceivedEmail({
    creatorName,
    businessName,
    businessType,
    offerAmount,
    offerLink,
    expiresIn,
}: OfferReceivedEmailProps) {
    return (
        <Html>
            <Head />
            <Preview>New collaboration offer from {businessName}! 💰</Preview>
            <Body style={{ fontFamily: "Inter, sans-serif", backgroundColor: "#F7F8FC" }}>
                <Container style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
                    <Section style={{ backgroundColor: "#1B3A6B", padding: "30px", borderRadius: "12px 12px 0 0", textAlign: "center" }}>
                        <Heading style={{ color: "#C9A84C", fontSize: "28px", margin: 0 }}>
                            CREVO
                        </Heading>
                        <Text style={{ color: "white", margin: "8px 0 0" }}>
                            Where Creators and Opportunity Meet
                        </Text>
                    </Section>
                    <Section style={{ backgroundColor: "white", padding: "30px", borderRadius: "0 0 12px 12px" }}>
                        <Heading as="h2" style={{ color: "#1B3A6B" }}>
                            New Offer, {creatorName}! 🎉
                        </Heading>
                        <Text>
                            <strong>{businessName}</strong> ({businessType}) has sent you a
                            collaboration offer{offerAmount ? ` worth ₹${offerAmount.toLocaleString("en-IN")}` : ""}.
                        </Text>
                        <Hr />
                        <Text style={{ color: "#6B7280" }}>
                            ⏰ This offer expires in <strong>{expiresIn}</strong>.
                            Respond quickly to maintain your response rate score.
                        </Text>
                        <Button
                            href={offerLink}
                            style={{
                                backgroundColor: "#C9A84C",
                                color: "white",
                                padding: "14px 28px",
                                borderRadius: "24px",
                                fontWeight: "bold",
                                display: "block",
                                textAlign: "center",
                            }}
                        >
                            View Offer & Respond →
                        </Button>
                        <Text style={{ fontSize: "12px", color: "#9CA3AF", marginTop: "20px" }}>
                            You received this because you're a creator on Crevo.
                            Manage notification preferences in your settings.
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    )
}
