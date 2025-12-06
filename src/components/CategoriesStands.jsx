import { useState, useEffect } from "react";
import DataTable from "../components/DataTable";
import { Eye, Edit, Trash2, Plus } from "lucide-react";
import { StatusBadge } from "../components/ui/Button";
import { useNavigate } from "react-router-dom";
import { getAllActivities } from "../services/activitiesService";
import toast from "react-hot-toast";

export default function CategoriesStands() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState([]);

  const columns = [
    {
      header: "Catégories",
      accessor: "Categories",
      render: (row) => (
        <div>
          <div className="font-medium text-gray-900">{row.Categories}</div>
        </div>
      ),
    },
    {
      header: "Statuts",
      accessor: "status",
      render: (row) => (
        <StatusBadge status={row.status} colorClass={row.statusColor} />
      ),
    },
    {
      header: "N° De Stands",
      accessor: "stands",
      render: (row) => (
        <span className="text-sm text-gray-700">{row.Stands}</span>
      ),
    },
    {
      header: "Date d'Ajout",
      accessor: "date",
      render: (row) => (
        <span className="text-sm text-gray-500">{row.date}</span>
      ),
    },
  ];

  const actions = [
    {
      icon: Edit,
      label: "",
      variant: "edit",
      onClick: () => navigate("/add-categorie"),
      customColor: "text-black",
    },
  ];

  // Charger les activités depuis l'API
  const fetchActivities = async () => {
    setLoading(true);
    try {
      const response = await getAllActivities({
        page: 1,
        per_page: 100,
      });

      const transformedData = response.data.activities_data.map((activity) => ({
        id: activity.id,
        Categories: activity.label,
        status: activity.is_deleted ? "Inactif" : "Actif",
        statusColor: activity.is_deleted 
          ? "bg-purple-100 text-purple-700" 
          : "bg-green-100 text-green-700",
        Stands: activity.stands_count,
        date: new Date(activity.created_at).toLocaleDateString("fr-FR"),
      }));

      setActivities(transformedData);
    } catch (error) {
      console.error("Erreur lors du chargement des activités:", error);
      toast.error("Erreur lors du chargement des catégories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <div>
      <div className="flex justify-end mb-6">
        <button
          onClick={() => navigate("/add-categorie")}
          className="bg-[#E8B51E] hover:bg-[#E8B51E]/90 flex items-center gap-2 rounded-xl px-6 py-1.5 text-lg font-medium text-black transition-colors shadow-xl"
        >
          <Plus size={16} />
          Ajouter une catégorie
        </button>
      </div>

      {loading ? (
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-12 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <DataTable
          title="Catégories récents"
          columns={columns}
          data={activities}
          actions={actions}
          onFilter={() => console.log("Filtrer")}
        />
      )}
    </div>
  );
}