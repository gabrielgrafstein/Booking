import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, isValidSessionToken } from "@/lib/adminAuth";

/**
 * Server-side admin session check for use inside Route Handlers and Server
 * Components. Middleware already gates /admin/*, but every /api/admin/*
 * route calls this too, so a bypassed or misconfigured middleware can't
 * expose admin actions on its own.
 */
export async function requireAdminSession(): Promise<boolean> {
  const token = cookies().get(ADMIN_COOKIE_NAME)?.value;
  return isValidSessionToken(token);
}
