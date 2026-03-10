import { getServerSession } from "next-auth/next";
import { authOptions } from "@/config/nextauth";

export async function getSessionWithToken() {
  const session = await getServerSession(authOptions);
  if (!session) return null;
  // The token is attached to the session object by the session callback
  // See config/nextauth.ts
  return session;
}
