"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { removeSession } from "@/actions/auth-actions";

const Header: React.FC = () => {
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await signOut(auth);      // Déconnexion Firebase
      await removeSession();    // Suppression du cookie
      router.push("/");         // Retour accueil
      router.refresh();
    } catch (error) {
      console.error("Erreur déconnexion header:", error);
    }
  };

  return (
    <div>
      <div className="navbar bg-base-100">
        <div className="flex items-center ml-auto gap-2">
          <span className="text-lg font-semibold text-gray-700">Admin</span>

          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full hover:cursor-pointer">
                <img
                  alt="Admin Profile"
                  src="https://www.pngmart.com/files/21/Admin-Profile-Vector-PNG-Clipart.png"
                />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between">Profil</a>
              </li>
              <li>
                <a>Paramètres du compte</a>
              </li>
              <li>
                <a onClick={handleLogout} className="cursor-pointer text-red-500 hover:bg-red-50">
                  Déconnexion
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
