
import { NextResponse } from "next/server";

export async function middleware(request) {
  const { pathname } = request.nextUrl;

// Redirect already authenticated admins from login page
if (pathname === "/admin/login") {
  const authToken = request.cookies.get("userInfo")?.value;

  if (!authToken) {
    return NextResponse.next();
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/admin/verify`,
      {
        method: "GET",
        headers: {
          Cookie: `userInfo=${authToken}`,
        },
        cache: "no-store",
      }
    );

    if (response.ok) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
  } catch (err) {
    console.error("Admin verification failed:", err);
  }

  return NextResponse.next();
}

  const authToken = request.cookies.get("userInfo")?.value;

  // Check login cookie
  if (!authToken) {
    return NextResponse.redirect(
      new URL("/admin/login", request.url)
    );
  }

  // Verify admin through backend
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/admin/verify`,
      {
        method: "GET",
        headers: {
          Cookie: `userInfo=${authToken}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.redirect(
        new URL("/admin/login", request.url)
      );
    }

    return NextResponse.next();

  } catch {
    return NextResponse.redirect(
      new URL("/admin/login", request.url)
    );
  }
}

export const config = {
  matcher: ["/admin/:path*"],
};
