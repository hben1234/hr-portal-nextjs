"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Crée un cookie quand l'utilisateur se connecte
export async function createSession() {
  cookies().set("user_session", "logged_in", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 semaine
    path: "/",
  });
}

// Supprime le cookie quand l'utilisateur se déconnecte
export async function removeSession() {
  cookies().delete("user_session");
}