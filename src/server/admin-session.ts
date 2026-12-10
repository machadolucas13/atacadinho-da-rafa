import { cookies } from "next/headers";
import { verifySession } from "@/lib/session-token";

const SESSION_COOKIE = "admin_session";

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE)?.value;
  const ADMIN_SECRET = process.env.ADMIN_SECRET;
  if (!ADMIN_SECRET) return false;
  return verifySession(ADMIN_SECRET, session);
}

