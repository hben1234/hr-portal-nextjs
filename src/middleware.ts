import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 1. Récupérer le cookie de session
  const session = request.cookies.get("user_session")?.value;

  // 2. Définir les routes protégées 
  // Si l'utilisateur n'est PAS connecté et essaie d'aller ailleurs que sur la page de login (racine "/")
  if (!session && request.nextUrl.pathname !== "/") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 3. Si l'utilisateur EST connecté et essaie d'aller sur la page de login
  if (session && request.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

// Configuration : Le middleware s'applique à tout SAUF les fichiers statiques (images, etc.)
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|assets|favicon.ico).*)"],
};