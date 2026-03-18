import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"

export const { handlers, auth, signIn, signOut } = NextAuth({
    // NO PrismaAdapter here — it crashes when DB is unreachable
    // We handle user persistence manually in API routes + callbacks
    session: { strategy: "jwt" },
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: "/login",
        newUser: "/signup",
        error: "/login",
    },
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID ?? "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
        }),
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null

                try {
                    // Lazy import prisma so initialization doesn't crash the whole auth config
                    const { prisma } = await import("@/lib/prisma")
                    const user = await prisma.user.findUnique({
                        where: { email: credentials.email as string },
                    })
                    if (!user || !user.passwordHash) return null
                    const isValid = await bcrypt.compare(
                        credentials.password as string,
                        user.passwordHash
                    )
                    if (!isValid) return null
                    return {
                        id: user.id,
                        email: user.email,
                        name: user.name,
                        role: user.role,
                    }
                } catch (error) {
                    console.error("[auth] DB error during authorize:", error)
                    return null
                }
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id
                token.role = (user as any).role
            }
            return token
        },
        async session({ session, token }) {
            if (token) {
                session.user.id = token.id as string
                session.user.role = token.role as string
            }
            return session
        },
        async signIn({ user, account }) {
            // For OAuth logins, create/upsert the user in DB
            if (account?.provider !== "credentials" && user.email) {
                try {
                    const { prisma } = await import("@/lib/prisma")
                    const existing = await prisma.user.findUnique({
                        where: { email: user.email },
                    })
                    if (!existing) {
                        await prisma.user.create({
                            data: {
                                email: user.email,
                                name: user.name ?? "User",
                                role: "CREATOR", // Default — user can change role later
                                avatar: user.image,
                            }
                        })
                    }
                } catch (error) {
                    console.error("[auth] DB error during OAuth signIn:", error)
                    // Don't block sign-in if DB is down
                }
            }
            return true
        },
    },
})
