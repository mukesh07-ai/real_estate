import GoogleProvider from "next-auth/providers/google"
import { NextAuthOptions } from "next-auth"
import apiService from "@/lib/api-service"
import { env } from "@/lib/env-validation"

console.log("[NextAuth] Environment validation completed")
console.log("[NextAuth] GOOGLE_CLIENT_ID:", env.GOOGLE_CLIENT_ID)
console.log("[NextAuth] GOOGLE_CLIENT_SECRET:", env.GOOGLE_CLIENT_SECRET ? '***SET***' : undefined)
console.log("[NextAuth] NEXTAUTH_URL:", env.NEXTAUTH_URL)
console.log("[NextAuth] NODE_ENV:", env.NODE_ENV)

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: env.GOOGLE_CLIENT_ID!,
      clientSecret: env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: env.NEXTAUTH_SECRET,
  jwt: {
    secret: env.NEXTAUTH_SECRET,
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
  },
  debug: env.NODE_ENV === 'development',
  callbacks: {

    async jwt({ token, account, profile }) {

      // Always fetch a backend JWT for every session (not just on first login)
      if (token.email) {
        try {
          const backendBase = (process.env.FASTAPI_BASE_URL || '').replace(/\/$/, '')
          if (!backendBase) {
            return token;
          }
          const backendAuthResponse = await fetch(`${backendBase}/api/auth/google-login-callback`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: token.email,
              name: token.name || (profile && profile.name),
              image: token.picture || (profile && profile.image),
              // userType will be 'individual' by default on backend if not explicitly set
            }),
          });

          if (backendAuthResponse.ok) {
            const backendData = await backendAuthResponse.json();
            token.id = backendData.user_id; // Set NextAuth token ID from backend user ID
            token.token = backendData.access_token; // Store backend-issued JWT
            // Prefer canonical casing from backend models (userType)
            (token as any).userType = backendData.userType || backendData.user_type || (token as any).userType;
            (token as any).emailVerified = true; // Backend confirms email is verified for Google users
            // Avoid guessing here; we'll hydrate canonical fields from /api/users/email below
          }
        } catch (e) {
          // Silent error handling
        }
      }

      // Hydrate canonical user fields from backend schema for every session
      if (token.email) {
        try {
          const backendBase2 = (process.env.FASTAPI_BASE_URL || '').replace(/\/$/, '')
          if (!backendBase2) {
            console.error("[NextAuth][DEBUG] FASTAPI_BASE_URL not configured for user fetch");
          } else {
            const userResp = await fetch(`${backendBase2}/api/users/email/${encodeURIComponent(String(token.email))}`);
            if (userResp.ok) {
              const userJson = await userResp.json();
              // Canonical fields from backend UserResponse
              token.id = userJson.id || token.id;
              token.name = userJson.name || token.name;
              token.email = userJson.email || token.email;
              (token as any).phone = userJson.phone || '';
              (token as any).userType = userJson.userType || (token as any).userType || 'individual';
              (token as any).emailVerified = typeof userJson.email_verified === 'boolean' ? userJson.email_verified : (token as any).emailVerified;
            }
          }
        } catch (e) {
          // Silent error handling
        }
      }

      console.log("[NextAuth][DEBUG] Final token before return from jwt callback:", token);
      return token;
    },
    async session({ session, token }) {
      console.log("[NextAuth][DEBUG] session callback START:", { session, token });
      if (session.user && token) {
        session.user.name = token.name as string || session.user.name;
        session.user.email = token.email as string || session.user.email;
        session.user.id = token.id as string;
        (session.user as any).phone = (token as any).phone || '';
        (session.user as any).userType = (token as any).userType;
        (session.user as any).emailVerified = (token as any).emailVerified;
        (session as any).token = token.token || '';

        // --- ADD THIS DEBUG LOG --- //
        console.log("[NextAuth][DEBUG] Session callback: session.token (first 20 chars):", (session as any).token?.substring(0, 20) + "...");
        // --- END DEBUG LOG --- //

      }
      console.log("[NextAuth][DEBUG] Final session before return from session callback:", session);
      return session;
    },
  },
} 