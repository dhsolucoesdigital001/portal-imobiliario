import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { PrismaClient } from "@prisma/client"
import CredentialsProvider from "next-auth/providers/credentials"
import { timingSafeEqual } from "crypto"

const prisma = new PrismaClient()

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a)
  const bb = Buffer.from(b)
  return ba.length === bb.length && timingSafeEqual(ba, bb)
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email
        const password = credentials?.password
        const masterEmail = process.env.MASTER_ADMIN_EMAIL
        const masterPassword = process.env.MASTER_ADMIN_PASSWORD
        if (
          typeof email === "string" &&
          typeof password === "string" &&
          masterEmail &&
          masterPassword &&
          safeEqual(email, masterEmail) &&
          safeEqual(password, masterPassword)
        ) {
          return { id: "master", email: masterEmail, name: "Master", role: "admin" }
        }
        return null
      },
    }),
  ],
})

export const { GET, POST } = handlers
