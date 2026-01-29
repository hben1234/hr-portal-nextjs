"use client";
import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";
import { Calendar } from "lucide-react";

function Form2() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    phoneNumber: "",
    recruitmentDate: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log("Form submitted:", formData);
    // Open the dialog
    document.getElementById("openDialog").click();
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <section className="mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-lg mx-auto">
          <h3 className="text-gray-800 text-2xl font-bold mb-6">
            Modification des informations
          </h3>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
                    Nom
                  </label>
                  <input
                    className="w-full rounded-lg border-gray-300 p-3 text-sm focus:ring-2 focus:ring-green-600"
                    placeholder="Nom"
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 mb-1">
                    Prénom
                  </label>
                  <input
                    className="w-full rounded-lg border-gray-300 p-3 text-sm focus:ring-2 focus:ring-green-600"
                    placeholder="Prénom"
                    type="text"
                    id="prenom"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone-number" className="block text-sm font-medium text-gray-700 mb-1">
                  Numéro de téléphone
                </label>
                <input
                  className="w-full rounded-lg border-gray-300 p-3 text-sm focus:ring-2 focus:ring-green-600"
                  placeholder="Numéro de téléphone"
                  type="tel"
                  id="phone-number"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="relative">
                <label htmlFor="recruitment-date" className="block text-sm font-medium text-gray-700 mb-1">
                  Date de recrutement
                </label>
                <div className="relative">
                  <input
                    className="w-full rounded-lg border-gray-300 p-3 text-sm pr-10 focus:ring-2 focus:ring-green-600"
                    type="date"
                    id="recruitment-date"
                    name="recruitmentDate"
                    value={formData.recruitmentDate}
                    onChange={handleInputChange}
                    required
                  />
                   </div>
                {formData.recruitmentDate && (
                  <p className="mt-1 text-sm text-gray-500">
                    Date sélectionnée: {new Date(formData.recruitmentDate).toLocaleDateString('fr-FR')}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className="w-full rounded-lg bg-green-600 px-5 py-3 font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
                >
                  Modifier
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button id="openDialog" className="hidden">Open Dialog</button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 w-full h-full bg-black bg-opacity-40" />
          <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-lg mx-auto px-4">
            <div className="bg-white rounded-lg shadow-xl px-6 py-8">
              <div className="flex items-center justify-center w-12 h-12 mx-auto bg-green-100 rounded-full mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-green-600"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <Dialog.Title className="text-xl font-semibold text-gray-900 text-center mb-4">
                Informations modifiées avec succès!
              </Dialog.Title>

              <div className="flex flex-col sm:flex-row items-center gap-3 mt-6">
                <Dialog.Close asChild>
                  <button
                    onClick={() => router.push("/dashboard")}
                    className="w-full sm:w-1/2 px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
                  >
                    Table de bord
                  </button>
                </Dialog.Close>
                <Dialog.Close asChild>
                  <button
                    className="w-full sm:w-1/2 px-4 py-2 text-gray-800 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                  >
                    Fermer
                  </button>
                </Dialog.Close>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

export default Form2;