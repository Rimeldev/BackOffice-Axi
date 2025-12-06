import React, { useState } from "react";
import { X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { getStandDetail, restoreStand } from "../services/dashboardService";
import { useEffect } from "react";


{/* Mini-component propre et réutilisable */}
const InfoRow = ({ label, value }) => (
  <div>
    <p className="text-xs font-medium text-gray-600">{label}</p>
    <p className="text-sm font-semibold border-b-2 border-[#E8B51E] pb-1">
      {value || "—"}
    </p>
  </div>
);

export default function StandDetail() {
  const { id } = useParams(); // récupère stand_id depuis l’URL
  console.log("ID récupéré :", id);
  const navigate = useNavigate();

   

const getImageUrl = (file) => {
  if (!file) return null;

  if (file.file_url.startsWith("http")) {
    return file.file_url;
  }

  // Sinon on reconstruit l’URL manuellement
  return `https://axi.alwaysdata.net/files/stand-banner/${file.file_url}`;
};


  const [stand, setStand] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


 useEffect(() => {
    const fetchStandDetail = async () => {
      try {
        const response = await getStandDetail(id); // appel API
        setStand(response.data);
      } catch (err) {
        setError("Impossible de charger les détails du stand.");
      } finally {
        setLoading(false);
      }
    };

    fetchStandDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-lg">
        Chargement des détails…
      </div>
    );
  }

  if (error || !stand) {
  console.error("Erreur de chargement du stand:", error);

  return (
    <div className="flex flex-col items-center justify-center h-screen px-4 text-center">
      <p className="text-red-600 text-lg font-semibold mb-2">
        Impossible de charger les détails du stand.
      </p>

      <p className="text-gray-700 mb-6">
        Ce stand a été supprimé. Vous pouvez le restaurer si nécessaire.
      </p>

      <div className="flex gap-4">
        <button
          onClick={async () => {
            try {
              await restoreStand(id);
              navigate("/stands");
            } catch (err) {
              alert("Erreur lors de la restauration du stand.");
            }
          }}
          className="px-6 py-2 bg-[#E8B51E] hover:bg-[#d4a51a] text-black rounded-lg font-medium"
        >
          Restaurer le stand
        </button>

        <button
          onClick={() => navigate("/stands")}
          className="px-6 py-2 bg-black text-white rounded-lg"
        >
          Retour
        </button>
      </div>
    </div>
  );
}


  return (
    <div className="relative min-h-screen bg-white">
      {/* Banner en haut */}
      <div className="relative">
        <img
         src={getImageUrl(stand.banner_s?.[0])}
          alt="Banner stand"
          className="w-full h-60 object-cover rounded-2xl"
        />
        {/* Bouton fermer sur le banner */}
        <button
          onClick={() => navigate("/stands")}
          className="absolute top-4 right-4 bg-white rounded-full p-1"
        >
          <X size={20} className="text-black hover:rotate-90 transition-transform" />
        </button>
      </div>

      {/* Contenu principal */}
      <div className="px-8 py-6">
        {/* Photo de profil + Info de base */}
        <div className="flex items-start gap-6 mb-6">
          {/* Photo de profil (superposée sur le banner) */}
          <div className="flex-shrink-0">
            <img
              src={stand.profile_image}
              alt={stand.enterprise_name}
              className="w-32 h-32 rounded-full object-cover border-2 border-[#E8B51E] shadow-lg"
            />
          </div>

          {/* Informations principales */}
          <div className="flex-1 pt-2">
            <p className="text-sm text-black mb-1">
              Nom de l'entreprise : <span className="font-bold text-black">{stand.enterprise_name}</span>
            </p>
            <p className="text-sm text-black mb-1">
              Type d'activité : <span className="font-semibold text-black">{stand.activity.label}</span>
            </p>
            <div className="mt-2">
              <p className="text-sm text-black mb-1">Description :</p>
              <p className="text-sm text-gray-800 leading-relaxed">
                {stand.description}
              </p>
            </div>
          </div>
        </div>



{/* Coordonnées du stand */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">

  <InfoRow label="Ville" value={stand.city} />

  <InfoRow label="Adresse complète" value={stand.address} />

  <InfoRow label="N° de Téléphone" value={stand.phone_number} />

  <InfoRow label="Numéro IFU" value={stand.ifu} />

  <div className="col-span-1 sm:col-span-2 md:col-span-3">
    <InfoRow label="Registre" value={stand.r_cm} />
  </div>

</div>



        {/* Boutons d'action */}
        <div className="flex gap-3">
          <button
            className="px-10 py-2 bg-[#E8B51E] hover:bg-[#d4a51a] text-black font-medium text-sm  rounded-lg transition-colors"
          >
            Voir le propriétaire
          </button>
          
        </div>
      </div>
    </div>
  );
}