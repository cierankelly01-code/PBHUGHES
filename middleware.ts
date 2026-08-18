import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Protects /staff/* (BUILD_PROMPT.md §9) and keeps Supabase sessions
 * refreshed so Matthew and Will stay signed in for months, not weeks.
 */
export async function middleware(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // no Supabase yet → whole portal is a 404-equivalent redirect home
  if (!url || !key) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  // IMPORTANT: getUser() (not getSession()) — validates the JWT server-side
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isLoginPage = request.nextUrl.pathname === "/staff/login";

  if (!user && !isLoginPage) {
    const login = new URL("/staff/login", request.url);
    return NextResponse.redirect(login);
  }
  if (user && isLoginPage) {
    return NextResponse.redirect(new URL("/staff", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/staff/:path*"],
};
