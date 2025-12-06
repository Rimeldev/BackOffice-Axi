import React from 'react';
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";

export default function StandsValid() {
  const navigate = useNavigate();

  // Données du stand
  const stand = {
    name: "Barber shaoer",
    activity: "Restaurant",
    city: "Godomey, Benin",
    address: "Godomey, rue Etoile",
    ifu: "4609887545678889996",
    register: "4609887545678889996",
    tel: "+229 456789456789",
    description: "CHez Barber Shaper, nous sommes specialiste en coiffure. vous prendrez du plaisir a etre avec nous, nous prenons soins de vos cheveux.",
    avatar: "https://scontent.fcoo1-2.fna.fbcdn.net/v/t39.30808-6/475449356_1002055485156034_7288510020116792796_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeHT9CEm_DxXt-wXMUv0Rqv6M2YF5TgCMVMzZgXlOAIxU_4XxMHChdIuoAPS3vOTN3LPOvPaXUR19zF4WG97K0y4&_nc_ohc=1tPCu71nb_kQ7kNvwEa6tE9&_nc_oc=AdnGVIsTmNNV7u8GDmh62UVOHsPBU9GLulUy7s_nJ2JMVI-awACU_ldFBylgflphUVs&_nc_zt=23&_nc_ht=scontent.fcoo1-2.fna&_nc_gid=ntjI93kqVo6kPjum6Iqxpw&oh=00_AfcDIXTwJaNSKKm9UptXj9Vc0aaa1D3Ez4AhjB-IyQSMVw&oe=690C1DBC",
  };

  // Configuration des champs avec leurs labels et valeurs
  const fields = [
    { label: "Nom de l'entreprise", value: stand.name },
    { label: "Type d'activité", value: stand.activity },
    { label: "Ville", value: stand.city },
    { label: "Adresse complète", value: stand.address },
    { label: "Numéro IFU", value: stand.ifu },
    { label: "N° Registre de Commerce / Registre de Métier", value: stand.register },
    { label: "N° de Téléphone", value: stand.tel },
    { label: "Description", value: stand.description, isTextarea: true },
  ];

  const handleValidate = () => {
    console.log("Validation du stand:", stand);
    // Logique de validation API ici
    navigate("/stands");
  };

  return (
    <div className="relative min-h-screen bg-white flex flex-col items-center py-6 px-6">
      {/* Bouton fermer */}
      <button
        onClick={() => navigate("/stands")}
        className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
      >
        <X size={20} className="text-gray-500" />
      </button>

      {/* Titre */}
      <h2 className="text-xl font-poppins font-bold text-black text-center mb-6">
        Valider un nouveau stands
      </h2>

      {/* Photo du stand */}
      <div className="mb-6">
        <img
          src={stand.avatar}
          alt={stand.name}
          className="w-28 h-28 rounded-full object-cover border-4 border-[#E8B51E]"
        />
      </div>

      {/* Formulaire */}
      <div className="w-full max-w-md space-y-4">
        {fields.map((field, index) => (
          <div key={index}>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              {field.label}
            </label>
            {field.isTextarea ? (
              <textarea
                value={field.value}
                readOnly
                rows={4}
                className="w-full px-4 py-2 text-sm text-gray-700 bg-gray-100 border border-[#E8B51E] rounded-lg resize-none cursor-default"
              />
            ) : (
              <input
                type="text"
                value={field.value}
                readOnly
                className="w-full px-4 py-2 text-sm text-gray-700 bg-gray-100 border border-[#E8B51E] rounded-lg cursor-default"
              />
            )}
          </div>
        ))}

        {/* Bouton Valider */}
        <button
          onClick={handleValidate}
          className="w-full mt-6 px-6 py-2.5 bg-[#E8B51E] hover:bg-[#d4a51a] text-black font-semibold rounded-lg transition-colors shadow-sm"
        >
          Valider
        </button>
      </div>
    </div>
  );
}