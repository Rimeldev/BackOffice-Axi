import React, { useEffect, useState } from "react";
import { getdashboardStats } from "../services/dashboardService";

export default function HeroSection() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getdashboardStats();
        setStats(data);
      } catch (error) {
        console.error("Erreur de chargement des stats :", error);
      }
    }
    fetchData();
  }, []);

  if (!stats) {
    return <p className="text-center text-gray-500">Chargement des statistiques...</p>;
  }

  const userName = "Administrateur";

  const displayStats = {
    standsActifs: {
      value: stats.total_stands?.approved?.total ?? 0,
      label: "Stands actifs",
    },
    revenusMensuels: {
      value: `$${stats.monthly_income?.total ?? 0}`,
      label: "Revenus mensuels",
    },
    tauxCroissance: {
      value: `${stats.growth_rate?.total ?? 0}%`,
      label: "Taux de croissance",
    },
  };

  return (
    <div className="relative bg-menu-gradient text-white rounded-2xl p-6 mb-6 shadow-lg overflow-hidden">
      {/* Cercle en arrière-plan */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-1/4 -translate-y-1/4"></div>

      {/* Titre et description */}
      <div className="mb-4">
        <h1 className="text-2xl text-white font-poppins font-bold mb-2">
          Bon retour, {userName} ! 👋
        </h1>
        <p className="text-white/70 text-sm max-w-2xl">
          Donner du pouvoir aux petites entreprises à travers l'Afrique grâce à la plateforme Axi
        </p>
      </div>

      {/* Statistiques */}
      <div className="flex gap-12">
        {/* Stands actifs */}
        <div className="text-center">
          <h3 className="text-2xl font-bold">{displayStats.standsActifs.value}</h3>
          <p className="text-white/70 text-sm">{displayStats.standsActifs.label}</p>
        </div>

        {/* Revenus mensuels */}
        <div className="text-center">
          <h3 className="text-2xl font-bold">{displayStats.revenusMensuels.value}</h3>
          <p className="text-white/70 text-sm">{displayStats.revenusMensuels.label}</p>
        </div>

        {/* Taux de croissance */}
        <div className="text-center">
          <h3 className="text-2xl font-bold">{displayStats.tauxCroissance.value}</h3>
          <p className="text-white/70 text-sm">{displayStats.tauxCroissance.label}</p>
        </div>
      </div>
    </div>
  );
}
