// components/AddAdmin.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import Button from "../components/ui/Button";
import { addAdmin } from "../services/adminService";
import toast from 'react-hot-toast';

export default function AddAdmin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    username: "",
    email: "",
  });

  // Tableau des champs du formulaire
  const formFields = [
    {
      name: "nom",
      placeholder: "Nom",
      type: "text",
    },
    {
      name: "prenom",
      placeholder: "Prénom",
      type: "text",
    },
    {
      name: "username",
      placeholder: "Nom d'utilisateur",
      type: "text",
    },
    {
      name: "email",
      placeholder: "Email",
      type: "email",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

   const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const payload = {
        firstname: formData.prenom,
        lastname: formData.nom,
        email: formData.email,
        username: formData.username,
      };

      console.log("📤 Envoi API :", payload);

      const res = await addAdmin(payload);

      console.log("✅ Admin ajouté :", res);

      toast.success("Administrateur ajouté avec succès !");
      navigate("/users");
    } catch (err) {
      console.error("❌ Erreur API :", err);
      toast.error("Erreur lors de l'ajout de l'administrateur.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="relative h-full flex flex-col items-center py-6 px-6 overflow-hidden">
    
      <button
        onClick={() => navigate("/users")}
        className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full"
      >
        <X size={20} className="text-gray-500" />
      </button>

      <h2 className="text-xl font-poppins font-bold text-black text-center mb-10">
        Ajoutez un administrateur à Axi
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md">
        {formFields.map((field) => (
          <input
            key={field.name}
            type={field.type}
            name={field.name}
            placeholder={field.placeholder}
            value={formData[field.name]}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border text-black placeholder:text-black placeholder:text-xs border-[#AAAAAA] rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
          />
        ))}
        <Button title={loading ? "Chargement..." : "Ajouter"} disabled={loading} />
      </form>
    </div>
  );
}
