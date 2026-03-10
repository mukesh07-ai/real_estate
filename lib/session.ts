// Minimal session utilities to satisfy imports and keep auth conservative
// Replace with real implementations that integrate with next-auth or your session store.

export type Session = {
  user?: { id?: string; name?: string | null; email?: string | null }
} | null

export async function getSession(): Promise<Session> {
  // TODO: wire up next-auth getServerSession or custom logic
  return null
}

export async function getCurrentUser() {
  return null
}

export async function getCurrentUserSession() {
  return null
}

export async function setUserSession(_data: any) {
  return { success: true }
}

export async function clearUserSession() {
  return { success: true }
}

export async function requireAuth() {
  const session = await getSession()
  if (!session?.user?.id) throw new Error("Authentication required")
  return session
}

export async function isAuthenticated() {
  const session = await getSession()
  return !!session?.user?.id
}

export async function createSession(_data?: any) {
  return { success: true }
}

export async function deleteSession() {
  return { success: true }
}

export async function updateSession(_data: any) {
  return { success: true }
}
