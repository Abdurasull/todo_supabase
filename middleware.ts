import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function middleware(req: any) {
  const supabase = await createSupabaseServerClient();

  const { data } = await supabase.auth.getUser();

  

  if (!data.user && req.nextUrl.pathname.startsWith("/dashboard")) {
    return Response.redirect(new URL("/login", req.url));
  }
}