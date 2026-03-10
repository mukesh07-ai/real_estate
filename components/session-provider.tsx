"use client";
import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";
import type { Session } from "next-auth";

export default function CustomSessionProvider({
  children,
  session,
}: { 
  children: ReactNode;
  session?: Session | null; // Make session optional
}) {
  return <SessionProvider session={session}>{children}</SessionProvider>;
} 