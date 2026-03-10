import { DefaultSession, DefaultUser } from "next-auth";
import { JWT as NextAuthJWT } from "next-auth/jwt";

// Extend the Session type provided by NextAuth
declare module "next-auth" {
  interface Session {
    user: {
      id?: string;
      userType?: "individual" | "broker" | "developer" | "admin";
      phone?: string;
      emailVerified?: boolean;
      // Add other custom properties you might have on your user object
    } & DefaultSession["user"];
  }

  // Extend the User type provided by NextAuth (used in jwt callback)
  interface User extends DefaultUser {
    userType?: "individual" | "broker" | "developer";
    phone?: string;
    emailVerified?: boolean;
    // Add other custom properties to the User object
  }
}

// Extend the JWT Token type provided by NextAuth
declare module "next-auth/jwt" {
  interface JWT extends NextAuthJWT {
    id?: string;
    userType?: "individual" | "broker" | "developer";
    phone?: string;
    emailVerified?: boolean;
    token?: string; // This is the actual JWT string from Google's id_token or your custom backend token
  }
} 