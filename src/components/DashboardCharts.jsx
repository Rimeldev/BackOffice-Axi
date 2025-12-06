import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import toast from "react-hot-toast";
import { getdashboardStats } from "../services/dashboardService"; //
import { useEffect, useState } from "react";
// Données fictives

export default function DashboardCharts() {

    const [revenueData, setRevenueData] = useState([]);
  const [engagementData, setEngagementData] = useState([]);
  const [loading, setLoading] = useState(true);

   useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const response = await getdashboardStats();
        console.log("📊 Données du dashboard:", response);

        // Vérification et mapping des données
        setRevenueData(response?.income_growth_chart || []);
        setEngagementData(response?.user_engagement_chart || []);
      } catch (error) {
        console.error("Erreur de chargement des stats :", error);
        toast.error("Erreur lors du chargement des statistiques");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">Chargement des graphiques...</div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
      {/* Croissance du revenu */}
      <div className="border border-[#E8B51E] rounded-xl bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
        <h3 className="text-xl font-semibold text-black mb-3">
          Croissance du revenu
        </h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f3f3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#EAB308"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Engagement des utilisateurs */}
      <div className="border border-[#E8B51E] rounded-xl bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
        <h3 className="text-xl font-semibold text-black mb-3">
          Engagement des utilisateurs
        </h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f3f3" />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#EAB308" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
