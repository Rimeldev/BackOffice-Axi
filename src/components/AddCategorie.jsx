// components/AddCategorie.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import Button from "../components/ui/Button";

export default function AddCategorie() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    categorie: "",
    statut: "",
  });

  // Tableau des champs du formulaire
  const formFields = [
    {
      name: "categorie",
      placeholder: "Nom de la catégorie",
      type: "text",
    },
    {
      name: "statut",
       placeholder: "Sélectionnez un statut",
      type: "select", // Changé en "select"
      options: [
        { value: "", label: "Sélectionnez un statut" },
        { value: "actif", label: "Actif" },
        { value: "inactif", label: "Inactif" },
      ],
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Données:", formData);
    // Ajouter logique API ici
    navigate("/categories-stands");
  };

  return (
    <div className="relative h-full flex flex-col items-center py-6 px-6 overflow-hidden">
    
      <button
        onClick={() => navigate("/categories-stands")}
        className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full"
      >
        <X size={20} className="text-gray-500" />
      </button>

      <h2 className="text-xl font-poppins font-bold text-black text-center mb-10">
        Ajoutez une Catégorie à Axì
      </h2>

       <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md">
        {formFields.map((field) => (
          <div key={field.name}>
            {/* Condition: Si c'est un select, afficher <select>, sinon <input> */}
            {field.type === "select" ? (
              <select
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border text-black border-[#AAAAAA] rounded-lg focus:outline-none focus:ring-2 focus:ring-gold text-xs"
              >
                {field.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                value={formData[field.name]}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border text-black placeholder:text-black placeholder:text-xs border-[#AAAAAA] rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
              />
            )}
          </div>
        ))}
        <Button title="Ajouter" />
      </form>
    </div>
  );
}
