import React from "react";
import { Users, Store, ShoppingCart, DollarSign, TrendingUp, Activity } from "lucide-react";
import { useEffect, useState } from "react";
import { getdashboardStats } from "../services/dashboardService";

export default function DashboardStats() {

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

  const statsData = [
    {
      id: 1,
      title: "Nombre total d'utilisateurs",
      value: stats.total_users?.total ?? 0,
      icon: <Users className="w-6 h-6 text-black" />,
      color: "bg-gold",
      change: `${stats.total_users?.variation ?? 0}%`,
      text: "par rapport au mois dernier",
      trend: (stats.total_users?.variation ?? 0) >= 0 ? "up" : "down",
    },
    {
      id: 2,
      title: "Stands approuvés",
      value: stats.total_stands?.approved?.total ?? 0,
      icon: <Store className="w-6 h-6 text-black" />,
      color: "bg-gold",
      change: `${stats.total_stands?.approved?.variation ?? 0}%`,
      text: "par rapport au mois dernier",
      trend: (stats.total_stands?.approved?.variation ?? 0) >= 0 ? "up" : "down",
    },
    {
      id: 3,
      title: "Nombre total de commandes",
      value: stats.total_orders?.total ?? 0,
      icon: <ShoppingCart className="w-6 h-6 text-black" />,
      color: "bg-gold",
      change: `${stats.total_orders?.variation ?? 0}%`,
      text: "par rapport au mois dernier",
      trend: (stats.total_orders?.variation ?? 0) >= 0 ? "up" : "down",
    },
    {
      id: 4,
      title: "Revenu mensuel",
      value: `$${stats.monthly_income?.total ?? 0}`,
      icon: <DollarSign className="w-6 h-6 text-black" />,
      color: "bg-gold",
      change: `${stats.monthly_income?.variation ?? 0}%`,
      text: "par rapport au mois dernier",
      trend: (stats.monthly_income?.variation ?? 0) >= 0 ? "up" : "down",
    },
    {
      id: 5,
      title: "Taux de croissance",
      value: `${stats.growth_rate?.total ?? 0}%`,
      icon: <TrendingUp className="w-6 h-6 text-black" />,
      color: "bg-gold",
      change: `${stats.growth_rate?.variation ?? 0}%`,
      text: "par rapport au mois dernier",
      trend: (stats.growth_rate?.variation ?? 0) >= 0 ? "up" : "down",
    },
    {
      id: 6,
      title: "Sessions actives",
      value: stats.active_sessions?.total ?? 0,
      icon: <Activity className="w-6 h-6 text-black" />,
      color: "bg-gold",
      change: `${stats.active_sessions?.variation ?? 0}%`,
      text: "par rapport au mois dernier",
      trend: (stats.active_sessions?.variation ?? 0) >= 0 ? "up" : "down",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 p-6">
  {statsData.map((item) => (
    <div
      key={item.id}
      className="flex flex-col items-start justify-center border border-gold rounded-xl p-5 bg-white hover:shadow-md transition-shadow"
    >
      {/* Icône */}
      <div className={`p-3 rounded-lg mb-3 ${item.color}`}>
        {item.icon}
      </div>

      {/* Texte */}
      <h3 className="text-sm font-medium text-black mb-1">
        {item.title}
      </h3>
      <p className="text-2xl font-bold text-gray-900 mb-1">
        {item.value}
      </p>
      <span
        className={`text-sm ${
          item.trend === "up" ? "text-green-500" : "text-red-500"
        }`}
      >
        {item.change}{" "}
        <span className="text-black">{item.text}</span>
      </span>
    </div>
  ))}
</div>

  );
}
