import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const authToken = request.cookies.get("authToken")?.value;
  const { pathname } = request.nextUrl;

  console.log( "Middleware triggered");
  console.log( "Pathname:", pathname);
  console.log( "Auth Token:", authToken || "No token found");

  const isAuthRoute = pathname === "/login" || pathname === "/signup";
  const isProtectedRoute = ["/layoutpage", "/about", "/udemy" ].includes(pathname);

  if (isAuthRoute) {
    console.log(" Auth Route");

    if (authToken) {
      console.log("User is logged in, redirecting to /layoutpage");
      return NextResponse.redirect(new URL("/layoutpage", request.url));
    } else {
      console.log(" No token, allow access to auth route");
    }
  }

  if (isProtectedRoute) {
    console.log(" Protected Route");

    if (!authToken) {
      console.log(" No token found, redirecting to /login");
      return NextResponse.redirect(new URL("/login", request.url));
    } else {
      console.log(" Token exists, allow access to protected route");
    }
  }

  console.log(" Passing through middleware");
  return NextResponse.next();
}

export const config = {
  matcher: ["/layoutpage", "/about", "/login", "/signup", "/udemy"],
};
