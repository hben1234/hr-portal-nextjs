"use client";
import { collection, onSnapshot, query, orderBy, doc, updateDoc } from "firebase/firestore";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/Dashboard/delete/Modal";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";


import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy, deleteDoc, doc } from "firebase/firestore";

const TeamTable = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedField, setSelectedField] = useState("nom"); 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Un peu plus d'éléments par page

  // --- 1. ÉTAT POUR LES VRAIES DONNÉES ---
  const [tableItems, setTableItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null); // Pour savoir qui supprimer

  const router = useRouter();

  // --- 2. RÉCUPÉRATION DES DONNÉES (TEMPS RÉEL) ---
  // 1. MODIFICATION DU USEEFFECT (Pour filtrer les supprimés)
  useEffect(() => {
    const q = query(collection(db, "profs"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const profsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      
      // FILTRE IMPORTANT : On ne garde que ceux qui NE SONT PAS supprimés
     
      const visibleProfs = profsData.filter(item => !item.isDeleted);
      
      setTableItems(visibleProfs);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // --- 3. GESTION DE LA SUPPRESSION ---
  const handleModalClose = () => {
    setIsModalOpen(false);
    setDeleteId(null);
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id); // On mémorise l'ID à supprimer
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    if (deleteId) {
      try {
        
        const profRef = doc(db, "profs", deleteId);
        
        await updateDoc(profRef, {
            isDeleted: true,
            deletedAt: new Date()  });

        console.log("Professeur déplacé dans la corbeille !");
        setIsModalOpen(false);
      } catch (error) {
        console.error("Erreur suppression :", error);
        alert("Impossible de supprimer.");
      }
    }
  };

  const handleModifierClick = (id) => {
   
    router.push(`/profs/modifier?id=${id}`);
  };

  // --- 4. FILTRAGE ET PAGINATION ---
  const filteredItems = tableItems.filter((item) =>
    item[selectedField]
      ?.toString()
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const totalItems = filteredItems.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);

 
  if (loading) {
    return <div className="p-8 text-center text-gray-500">Chargement des données...</div>;
  }

  return (
    <div className="max-w-screen-xl mx-auto px-4 md:px-8">
      {/* En-tête */}
      <div className="items-start justify-between md:flex">
        <div className="max-w-lg">
          <h3 className="text-gray-800 text-xl font-bold sm:text-2xl">
            Liste des professeurs
          </h3>
        </div>
        <div className="mt-3 md:mt-0">
          <a
            onClick={() => router.push("/profs/ajouter")}
            href="#"
            className="inline-flex items-center px-4 py-2 text-white duration-150 font-medium bg-sky-700 rounded-lg hover:bg-sky-500 active:bg-sky-800 md:text-sm"
          >
            <Image src="/assets/add.png" alt="Add" width={20} height={10} className="mr-2" />
            Ajouter un prof
          </a>
        </div>
      </div>

      {/* Barre de recherche */}
      <div className="mt-6 flex items-center">
        <select
          value={selectedField}
          onChange={(e) => setSelectedField(e.target.value)}
          className="mr-2 w-36 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-sky-200 focus:border-sky-500"
        >
          <option value="nom">Nom</option>
          <option value="prenom">Prénom</option>
          <option value="cat">Catégorie</option>
          <option value="date">Date</option>
          <option value="tel">Téléphone</option>
        </select>
        <input
          type="text"
          placeholder="Rechercher..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-72 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-sky-200 focus:border-sky-500 transition duration-150 ease-in-out"
        />
      </div>

      {/* Tableau */}
      <div className="mt-12 shadow-sm border rounded-lg overflow-x-auto">
        <table className="w-full table-auto text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b">
            <tr>
              <th className="py-3 px-6">Nom</th>
              <th className="py-3 px-6">Prénom</th>
              <th className="py-3 px-6">Catégorie</th>
              <th className="py-3 px-6">Date de recrutement</th>
              <th className="py-3 px-6">Téléphone</th>
              <th className="py-3 px-6">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 divide-y">
            {currentItems.length > 0 ? (
              currentItems.map((item, idx) => (
                <tr key={item.id || idx}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{item.nom}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.prenom}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        item.cat === 'A' ? 'bg-green-100 text-green-800' : 
                        item.cat === 'B' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                        {item.cat}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {/* Formatage de la date (YYYY-MM-DD -> DD/MM/YYYY) */}
                    {new Date(item.date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.tel}</td>
                  <td className="text-right px-6 whitespace-nowrap">
                    <button
                      onClick={() => handleModifierClick(item.id)}
                      className="py-2 px-3 bg-green-100 font-medium text-green-700 hover:text-white duration-150 hover:bg-green-500 rounded-lg mr-2"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDeleteClick(item.id)}
                      className="py-2 px-3 bg-red-100 font-medium text-red-600 hover:text-white duration-150 hover:bg-red-500 rounded-lg"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-8 text-gray-500">
                  Aucun professeur trouvé. Ajoutez-en un !
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex justify-between items-center">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          className={`flex items-center px-4 py-2 text-white bg-sky-300 rounded-lg hover:bg-sky-500 ${
            currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={currentPage === 1}
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <span className="text-gray-600 font-medium">
          Page {currentPage} sur {totalPages || 1}
        </span>
        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          className={`flex items-center px-4 py-2 text-white bg-sky-300 rounded-lg hover:bg-sky-500 ${
            currentPage === totalPages || totalPages === 0 ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={currentPage === totalPages || totalPages === 0}
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>

      {/* On passe la fonction de confirmation à la modale */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">        
            {isModalOpen && (
        <Modal 
          open={isModalOpen} 
          onClose={handleModalClose} 
          onConfirm={confirmDelete} 
        />
      )}
      </div>
      )}
    </div>
  );
};

export default TeamTable;