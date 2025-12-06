import React, { useState } from "react";
import { X, Camera } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { getUser, restoreUser, toggleUserActivation } from "../services/usersService";
import toast from "react-hot-toast";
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

export default function UserProfile() {
  const { user_id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  
    // Charger le user
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUser(user_id);
        setUser(data);
      } catch (error) {
        console.error(error);
        toast.error("Erreur lors du chargement du profil");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user_id]);


  // Restaurer ou Activer/Désactiver
  const handleAction = async () => {
    try {
      if (user.is_deleted) {
        await restoreUser(user_id);
        toast.success("Compte restauré");
        setUser((prev) => ({ ...prev, is_deleted: false }));
      } else {
        await toggleUserActivation(user_id);
        toast.success(
          user.is_active ? "Compte désactivé" : "Compte activé"
        );
        setUser((prev) => ({ ...prev, is_active: !prev.is_active }));
      }
    } catch (err) {
      console.log(err);
      toast.error("Une erreur est survenue");
    }
  };


  if (loading || !user)
    return <p className="p-8 text-center text-black">Chargement...</p>;

  return (
    <div className="relative h-full bg-white p-8 overflow-hidden">
      {/* Bouton fermer */}
      <button
        onClick={() => navigate("/users")}
        className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
      >
        <X size={20} className="text-gray-500" />
      </button>

      <div className="max-w-4xl">
        {/* Profil */}
        <div className="flex items-start gap-6 mb-8">
          <div className="flex-shrink-0 relative">
            <img
              src={user.avatar}
              alt={user.firstname}
              className="w-28 h-28 rounded-full object-cover border-2 border-[#E8B51E]"
            />

            {/* Bouton caméra */}
            <button
              className="absolute bottom-0 right-0 w-8 h-8 bg-[#E8B51E] rounded-full flex items-center justify-center hover:bg-yellow-500/80 transition-colors shadow-md"
            >
              <Camera size={20} className="text-white" />
            </button>
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-bold text-black mb-0.5">
              {user.firstname} {user.lastname}
            </h2>
            <p className="text-black font-medium text-sm mb-1">
              @{user.username}
            </p>
            <span className="text-sm font-medium text-black mb-0.5">
              {user.role}
            </span>
          </div>
        </div>

        {/* Coordonnées */}
        <div className="grid grid-cols-3 gap-8 mb-6">
          <InfoRow label="Email" value={user.email} />
          <InfoRow label="Adresse complète" value={user.address} />
          <InfoRow label="Téléphone" value={user.phone} />
        </div>

        {/* Boutons d'action */}
        <div className="flex gap-3">
          <button
            onClick={handleAction}
            className={`px-8 py-2 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm
              ${
                user.is_deleted
                  ? "bg-[#10B981] hover:bg-[#059669]" // Restaurer
                  : user.is_active
                  ? "bg-[#DC2626] hover:bg-[#b91c1c]" // Désactiver
                  : "bg-[#10B981] hover:bg-[#059669]" // Activer
              }
            `}
          >
            {user.is_deleted
              ? "Restaurer"
              : user.is_active
              ? "Suspendre"
              : "Activer"}
          </button>
        </div>
      </div>
    </div>
  );
}