"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation"; 
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { removeSession } from "@/actions/auth-actions";
import { BarChart3, Trash2, LayoutDashboard } from "lucide-react";

const Sidebar: React.FC = () => {
  const router = useRouter();
  const currentPath = usePathname(); // Get current path using usePathname

  const [activePath, setActivePath] = useState<string>(currentPath);

  const handleNavigation = (path: string) => {
    setActivePath(path);
    router.push(path);
  };
  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault(); // Empêche le rechargement de page
    try {
      await signOut(auth);      // 1. Déconnexion Firebase
      await removeSession();    // 2. Suppression du cookie serveur
      router.push("/");         // 3. Redirection
      router.refresh();         // 4. Force la mise à jour
    } catch (error) {
      console.error("Erreur déconnexion:", error);
    }
  };
  const getLinkClass = (path: string) => 
    `flex items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
      activePath === path
        ? "bg-sky-100 text-sky-700" 
        : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
    }`;
  return (
    <div>
      <div className="flex h-screen flex-col justify-between border-e bg-white">
        <div className="px-4 py-6">
          <Image src="/assets/um5_logo.png" alt="Logo" width={60} height={60} />

          <ul className="mt-6 space-y-1">
            <li>
              <a
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation("/dashboard");
                }}
                href="#"
                className={`block rounded-lg px-4 py-2 text-sm font-medium ${
                  activePath === "/dashboard"
                    ? "bg-gray-100 text-gray-700"
                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                }`}
              >
                Table de bord
              </a>
            </li>

            <li>
            <a
              onClick={(e) => { e.preventDefault(); handleNavigation("/analytics"); }}
              href="#"
              className={getLinkClass("/analytics")}
            >
              <BarChart3 size={20} /> 
              Analytique
            </a>
          </li>
            <li>
              <a
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation("/delete");
                }}
                href="#"
                className={`block rounded-lg px-4 py-2 text-sm font-medium ${
                  activePath === "/delete"
                    ? "bg-gray-100 text-gray-700"
                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                }`}
              >
                Corbeille
              </a>
            </li>

            <li>
              <details className="group [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between rounded-lg px-4 py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700">
                  <span className="text-sm font-medium">Compte</span>
                  <span className="shrink-0 transition duration-300 group-open:-rotate-180">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </summary>

                <ul className="mt-2 space-y-1 px-4">
                  <li>
                    <a
                      href="#"
                      className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                    >
                      paramètres
                    </a>
                  </li>

                  <li>
                    <form>
                      <button
                        type="button" 
                        onClick={handleLogout} 
                        className="w-full rounded-lg px-4 py-2 text-sm font-medium text-gray-500 [text-align:_inherit] hover:bg-gray-100 hover:text-gray-700"
                      >
                        Déconnexion
                      </button>
                    </form>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
