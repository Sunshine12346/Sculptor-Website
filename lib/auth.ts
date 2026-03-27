// lib/auth.ts
import { getServerSession } from "next-auth"; // <-- NEW IMPORT
import { PrismaAdapter } from "@next-auth/prisma-adapter"; // You'll need this if you're using Prisma with NextAuth
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "@/lib/services/prisma"; // <-- CORRECTED PRISMA IMPORT PATH
import bcrypt from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import { UnauthorizedError } from "./errors"; // <-- NEW IMPORT (for authorizeAdmin)

export const authOptions: NextAuthOptions = {
  // If you are using PrismaAdapter, make sure it's here
  // adapter: PrismaAdapter(prisma), // Uncomment if you are using PrismaAdapter
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        console.log("--- LOGIN ATTEMPT START ---");

        if (!credentials?.email || !credentials?.password) {
          console.log("❌ Error: Missing email or password in request");
          return null;
        }

        console.log("Searching for user:", credentials.email.toLowerCase());

        const user = await prisma.adminUser.findUnique({
          where: { email: credentials.email.toLowerCase() }, // Normalize to lowercase
        });

        if (!user) {
          console.log("❌ Error: No user found in database with that email");
          return null;
        }

        console.log("✅ User found. Comparing passwords...");

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password,
        );

        if (!isPasswordValid) {
          console.log("❌ Error: Password does not match hash");
          return null;
        }

        console.log("✅ Success: Login authorized for:", user.email);
        console.log("--- LOGIN ATTEMPT END ---");

        return {
          id: user.id,
          email: user.email,
          name: user.email,
          role: user.role as "ADMIN" | "USER",
        };
      },
    }),
    // ... add other providers like GoogleProvider if you have them
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days (example, adjust as needed)
  },
  jwt: {
    secret: process.env.NEXTAUTH_SECRET,
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role; // Add role to token
      }
      return token;
    },
    async session({ session, token }) {
      if (token.id) {
        session.user.id = token.id;
      }
      if (token.role) {
        session.user.role = token.role as "ADMIN" | "USER"; // Add role to session
      }
      return session;
    },
  },
  pages: {
    signIn: "/admin/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

// --- NEW HELPER FUNCTIONS (THESE WERE MISSING) ---

export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user;
}

export async function authorizeAdmin() {
  const user = await getCurrentUser();

  // Check for both 'ADMIN' and 'admin' to be safe,
  // or pick one and stick to it in the DB.
  const isAdmin = user?.role?.toUpperCase() === "ADMIN";

  if (!user || !isAdmin) {
    throw new UnauthorizedError("Unauthorized access: Admin role required.");
  }
  return user;
}
