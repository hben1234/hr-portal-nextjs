"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Icons } from "@/components/icons"
import { Button } from "@/components/button"
import { Input } from "@/components/input"
import { Label } from "@/components/label"

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { createSession } from "@/actions/auth-actions";

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {}

export function UserAuthForm({ className, ...props }: UserAuthFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState<boolean>(false)
  const [error, setError] = React.useState<string>("") // Pour afficher les erreurs

  async function onSubmit(event: React.SyntheticEvent) {
    event.preventDefault()
    setIsLoading(true)
    setError("")

    // 1. Récupérer les données du formulaire
    const target = event.target as typeof event.target & {
      email: { value: string };
      password: { value: string };
    };
    const email = target.email.value;
    const password = target.password.value;

    try {
      // 2. Connexion avec Firebase (Vérifie le mot de passe)
      await signInWithEmailAndPassword(auth, email, password);

      // 3. Création du cookie pour le Middleware (Serveur)
      await createSession();

      // 4. Redirection vers le tableau de bord
      router.push("/dashboard");
      router.refresh(); // Important pour mettre à jour le middleware
    } catch (err: any) {
      console.error("Erreur de connexion:", err);
      // Gestion basique des erreurs
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found') {
        setError("Email ou mot de passe incorrect.");
      } else {
        setError("Une erreur est survenue. Réessayez.");
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={cn("grid gap-6", className)} {...props}>
      <form onSubmit={onSubmit}>
        <div className="grid gap-2">
          
          {/* Zone d'erreur ajoutée */}
          {error && (
            <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded-md">
              {error}
            </div>
          )}

          <div className="grid gap-2">
            <Label htmlFor="email" className="text-[#004b87]">
              Adresse-email
            </Label>
            <Input
              id="email"
              name="email"
              placeholder="nom@exemple.com"
              type="email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isLoading}
              required // Champ obligatoire
            />
            <Label htmlFor="password" className="text-[#004b87]">
              Mot de passe
            </Label>
            <Input
              id="password"
              name="password" 
              placeholder="******"
              type="password"
              autoCapitalize="none"
              autoComplete="current-password"
              autoCorrect="off"
              disabled={isLoading}
              required // Champ obligatoire
            />
          </div>
          
          <div className="mt-3 text-right">
              <a href="#" className="text-sm text-sky-300 hover:underline hover:text-sky-500 ">
                mot de passe oublié?
              </a>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="bg-[#004b87] hover:bg-sky-300 hover:text-[#004b87] text-white border-zinc-500 shadow-xl"
          >
            {isLoading && (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            )}
            Connexion
          </Button>

        </div>
      </form>
    </div>
  )
}