import StandsMap from "./StandsMap";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { getdashboardStats } from "../services/dashboardService"; // ✅ à créer
import toast from "react-hot-toast";
import { useState, useEffect } from "react";

export default function DashboardStands() {

    const [standData, setStandData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await getdashboardStats();
        setStandData(res.stand_distribution);
      } catch (error) {
        toast.error("Erreur lors du chargement des stands");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <p className="text-center">Chargement...</p>;
  if (!standData) return <p className="text-center">Aucune donnée</p>;

  // 🔸 Calcul du pourcentage de stands actifs
  const totalStands = standData.zones.reduce(
    (acc, z) => acc + z.total,
    0
  );
  const activeCount = standData.zones.reduce(
    (acc, z) => acc + z.stands.filter((s) => s.is_active).length,
    0
  );
  const activePercent = totalStands ? Math.round((activeCount / totalStands) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
      <StandsMap  zones={standData.zones}/>
      <div className="md:col-span-1 border border-[#E5E7EB] rounded-xl bg-white p-6 flex flex-col shadow-sm hover:shadow-md transition-shadow">
  {/* Titre en haut à gauche */}
  <h3 className="text-sm font-semibold text-gray-800 mb-8 text-left">
    Catégories de stands
  </h3>
  
  {/* Graphique circulaire centré */}
  <div className="flex flex-col items-center justify-center flex-1">
    <div className="w-32 h-32">
      <CircularProgressbar
        value={activePercent}
        text={`${activePercent}%`}
        styles={buildStyles({
          textColor: "#000",
          textSize: "24px",
          pathColor: "#EAB308", // Jaune
          trailColor: "#000000", // Noir
          strokeLinecap: "round",
          pathTransitionDuration: 0.5,
        })}
        strokeWidth={8}
      />
    </div>
    <p className="text-sm text-gray-600 mt-4">Actifs sur {totalStands} stands</p>
  </div>
</div>
    </div>
  );
}
