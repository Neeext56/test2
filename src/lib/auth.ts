import CredentialsProvider from "next-auth/providers/credentials";
import { NextAuthOptions } from "next-auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";

if (!process.env.NEXTAUTH_SECRET) {
  throw new Error("Missing required environment variable NEXTAUTH_SECRET");
}

const nextAuthUrl =
  process.env.NEXTAUTH_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

if (!nextAuthUrl) {
  throw new Error(
    "Missing required environment variable NEXTAUTH_URL. Set NEXTAUTH_URL to your deployment URL."
  );
}

process.env.NEXTAUTH_URL = nextAuthUrl;

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        identifier: { label: "Email or username", type: "text" },
        password: { label: "Password", type: "password" },
        admin: { label: "Admin", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.identifier || !credentials?.password) {
          return null;
        }

        const identifier = credentials.identifier.trim();
        const normalizedIdentifier = identifier.toLowerCase();
        const user = await prisma.user.findFirst({
          where: {
            OR: [
              { email: normalizedIdentifier },
              { name: { equals: identifier, mode: "insensitive" } },
            ],
          },
        });

        if (!user) return null;
        if (user.status !== "ACTIVE") return null;
        if (credentials.admin === "true" && user.role !== "ADMIN") return null;

        const passwordValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!passwordValid) return null;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token) {
        session.user.role = token.role as "ADMIN" | "USER";
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  debug: false,
  secret: process.env.NEXTAUTH_SECRET,
};
