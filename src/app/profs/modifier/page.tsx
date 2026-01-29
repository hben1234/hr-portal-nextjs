"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import Link from "next/link";

function EditForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id"); // On récupère l'ID depuis l'URL

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  // État du formulaire
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    tel: "",
    date: "",
    cat: "A"
  });

 
  useEffect(() => {
    const fetchProf = async () => {
      if (!id) return;
      
      try {
        const docRef = doc(db, "profs", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setFormData({
            nom: data.nom || "",
            prenom: data.prenom || "",
            tel: data.tel || "",
            date: data.date || "",
            cat: data.cat || "A"
          });
        } else {
          alert("Professeur introuvable !");
          router.push("/dashboard");
        }
      } catch (error) {
        console.error("Erreur de chargement:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProf();
  }, [id, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 2. Mettre à jour les données dans Firebase
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    setSubmitting(true);
    try {
      const docRef = doc(db, "profs", id);
      await updateDoc(docRef, {
        nom: formData.nom,
        prenom: formData.prenom,
        tel: formData.tel,
        date: formData.date,
        cat: formData.cat 
      });

      alert("Modifications enregistrées !");
      router.push("/dashboard"); // Retour au tableau
    } catch (error) {
      console.error("Erreur mise à jour:", error);
      alert("Erreur lors de la modification.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-10 text-center">Chargement des données...</div>;

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">Modifier le professeur</h2>
          <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700">
             Fermer
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
              <input
                type="text"
                name="prenom"
                value={formData.prenom}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
            <input
              type="tel"
              name="tel"
              value={formData.tel}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date de recrutement</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
              <select
                name="cat"
                value={formData.cat}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
              >
                <option value="A">Catégorie A</option>
                <option value="B">Catégorie B</option>
                <option value="C">Catégorie C</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-4 mt-8 pt-4 border-t">
            <Link
              href="/dashboard"
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Annuler
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className={`px-6 py-2 text-sm font-medium text-white rounded-md ${
                submitting ? "bg-gray-400" : "bg-sky-600 hover:bg-sky-700"
              }`}
            >
              {submitting ? "Enregistrement..." : "Enregistrer les modifications"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ModifierPage() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <EditForm />
    </Suspense>
  );
}