import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Edge-safe middleware: uses only the JWT session + authConfig (no Prisma/bcrypt).
// The `authorized` callback in auth.config.ts decides access to /admin.
export default NextAuth(authConfig).auth;

export const config = {
  matcher: ["/admin/:path*"],
};
