import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe Auth.js config shared by middleware and the full server config.
 * MUST NOT import Prisma, bcrypt, or any Node-only module — middleware runs
 * on the Edge runtime. The credentials `authorize` logic lives in auth.ts.
 */
export const authConfig = {
  // Self-hosted (non-Vercel) deployments must explicitly trust the host.
  trustHost: true,
  pages: {
    signIn: "/admin/login",
  },
  
  session: { strategy: "jwt" },
  providers: [],
  callbacks: {
    
    // Used by middleware (and the route handler) to gate /admin.
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin = nextUrl.pathname.startsWith("/admin");
      const isOnLogin = nextUrl.pathname.startsWith("/admin/login");

      if (isOnLogin) {
        // Already logged in users skip the login page.
        if (isLoggedIn) {
          return Response.redirect(new URL("/admin", nextUrl));
        }
        return true;
      }

      if (isOnAdmin) {
        return isLoggedIn; // redirects to signIn page when false
      }

      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        // role is attached in auth.ts authorize()
        token.role = (user as { role?: string }).role ?? "EDITOR";
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
