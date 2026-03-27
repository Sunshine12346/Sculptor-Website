import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/admin/login",
  },
});

export const config = {
  // This protects every route starting with /admin
  // BUT it excludes /admin/login so you don't get a redirect loop
  matcher: ["/admin/:path*"],
};
