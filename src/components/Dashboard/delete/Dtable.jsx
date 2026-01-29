"use client";
import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Modalrecup from "@/components/Dashboard/delete/Modalrecup";
import { Search } from 'lucide-react';


import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy, doc, updateDoc } from "firebase/firestore";

const Dtable = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  
 
  const [tableItems, setTableItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  // 1. RÉCUPÉRER LES PROFS "SUPPRIMÉS"
  useEffect(() => {
    const q = query(collection(db, "profs"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allProfs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      // On ne garde que ceux qui ont l'étiquette isDeleted = true
      setTableItems(allProfs.filter(p => p.isDeleted === true));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  // 2. RESTAURER UN PROFESSEUR
  const handleRecoverClick = async (item) => {
    try {
      // On enlève l'étiquette isDeleted (on la met à false)
      await updateDoc(doc(db, "profs", item.id), {
        isDeleted: false
      });
      // Ouvrir la modale de succès pour confirmer visuellement
      setSelectedItem(item);
      setIsModalOpen(true);
    } catch (error) {
      console.error("Erreur lors de la récupération :", error);
      alert("Erreur de récupération");
    }
  };

  const filteredItems = useMemo(() => {
    return tableItems.filter((item) => { const nom = item.nom || "";
      const prenom = item.prenom || "";
      return (
        nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prenom.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  }, [tableItems, searchTerm]);

  if (loading) return <div className="p-8 text-center text-gray-500">Chargement de la corbeille...</div>;

  return (
    <div className="max-w-screen-xl mx-auto px-4 md:px-8">
      <div className="items-start justify-between md:flex">
        <div className="max-w-lg">
          <h3 className="text-red-500 text-xl font-bold sm:text-2xl">
            Corbeille (Professeurs supprimés)
          </h3>
        </div>
      </div>
      
      {/* Barre de recherche */}
      <div className="mt-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Rechercher..."
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        </div>
      </div>
      
      <div className="mt-6 shadow-sm border rounded-lg overflow-x-auto">
        <table className="w-full table-auto text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b">
            <tr>
              <th className="py-3 px-6">Nom</th>
              <th className="py-3 px-6">Prénom</th>
              <th className="py-3 px-6">Catégorie</th>
              <th className="py-3 px-6">Date de recrutement</th>
              <th className="py-3 px-6">Téléphone</th>
              <th className="py-3 px-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 divide-y">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, idx) => (
                <tr key={item.id || idx}>
                  <td className="px-6 py-4 whitespace-nowrap">{item.nom}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.prenom}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
                        {item.cat}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                     {item.date ? new Date(item.date).toLocaleDateString('fr-FR') : "-"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.tel}</td>
                  <td className="text-right px-6 whitespace-nowrap">
                    <button
                      onClick={() => handleRecoverClick(item)}
                      className="py-2 px-3 bg-green-100 font-medium text-green-700 hover:text-white duration-150 hover:bg-green-500 rounded-lg"
                    >
                      Restaurer
                    </button>
                  </td>
                </tr>
              ))
            ) : (
               <tr>
                <td colSpan="6" className="text-center py-8 text-gray-400 italic">
                  La corbeille est vide.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modalrecup open={isModalOpen} onClose={handleModalClose} selectedItem={selectedItem} />
    </div>
  );
};

export default Dtable;