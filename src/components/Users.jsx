import { useEffect, useState } from "react";
import DataTable from "../components/DataTable";
import FilterPanel from "../components/FilterPanel";
import { Eye, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getAllUsers, deleteUser, getTrashedUsers } from "../services/usersService";
import toast from "react-hot-toast";

export default function Users() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  // États des filtres
  const [filters, setFilters] = useState({
    role: "",
    q_name: "",
    q_email: "",
    q: "",
  });

  // Configuration des filtres pour FilterPanel
  const filterConfig = [
    {
      key: 'role',
      type: 'select',
      label: 'Rôle',
      options: [
        { value: '', label: 'Tous les rôles' },
        { value: 'simple', label: 'Simple' },
        { value: 'enterprise', label: 'Entreprise' },
        { value: 'admin', label: 'Admin' }
      ]
    },
    {
      key: 'q_name',
      type: 'input',
      label: "Nom",
      placeholder: "Nom ou prénom..."
    },
    {
      key: 'q_email',
      type: 'input',
      inputType: 'email',
      label: 'Email',
      placeholder: 'Email...'
    },
    {
      key: 'q',
      type: 'input',
      label: "Recherche globale",
      placeholder: "Rechercher..."
    }
  ];

  // Colonnes du tableau
  const columns = [
    {
      header: "Utilisateur",
      accessor: "name",
      render: (row) => (
        <div className="flex items-center gap-2">
          <div>
            <div className={`font-medium ${row.isDeleted ? 'line-through text-gray-400' : 'text-gray-900'}`}>
              {row.firstname} {row.lastname}
            </div>
            <div className="text-sm text-gray-500">{row.email}</div>
          </div>
          {row.isDeleted && (
            <span className="ml-2 px-2 py-0.5 bg-red-600 text-white text-xs rounded">
              Supprimé
            </span>
          )}
        </div>
      ),
    },
    {
      header: "Rôle",
      accessor: "role",
      render: (row) => (
        <span className="text-sm capitalize">{row.role}</span>
      ),
    },
    {
      header: "Date d'inscription",
      accessor: "created_at",
      render: (row) => (
        <span className="text-sm text-gray-500">
          {new Date(row.created_at).toLocaleDateString()}
        </span>
      ),
    },
  ];

  // Fonction de suppression
  const handleDelete = async (userId) => {
    try {
      const confirmDelete = window.confirm(
        "Êtes-vous sûr de vouloir supprimer cet utilisateur ? Cette action est irréversible."
      );
      if (!confirmDelete) return;

      toast.loading("Suppression en cours...");
      await deleteUser(userId);
      toast.dismiss();
      toast.success("Utilisateur supprimé avec succès !");
      fetchUsers(buildFilterParams());
    } catch (error) {
      toast.dismiss();
      toast.error("Erreur lors de la suppression");
      console.error(error);
    }
  };

  // Actions
  const actions = [
    {
      icon: Eye,
      label: "Activité",
      variant: "edit",
      onClick: (row) => navigate(`/activity-user/${row.id}`),
    },
    {
      icon: Trash2,
      label: "",
      variant: "delete",
      show: (row) => !row.isDeleted,
      onClick: (row) => handleDelete(row.id),
    },
  ];

  // Construire les paramètres de filtrage
  const buildFilterParams = () => {
    const params = {
      q: filters.q || "",
      q_name: filters.q_name || "",
      q_email: filters.q_email || "",
      filter_field: filters.role ? "role" : "",
      filter_value: filters.role || "",
    };
    return params;
  };

  // Charger les utilisateurs - Adapté à l'API
  const fetchUsers = async (filterParams = {}) => {
    try {
      setLoading(true);

      const params = {
        page,
        per_page: 10,
        ...filterParams
      };

      const [active, trashed] = await Promise.all([
        getAllUsers(params),
        getTrashedUsers(params)
      ]);

      // L'API retourne déjà is_deleted, on le normalise en isDeleted pour la cohérence
      const activeUsers = active.data.users_data.map(u => ({ 
        ...u, 
        isDeleted: u.is_deleted || false 
      }));
      const trashedUsers = trashed.data.users_data.map(u => ({ 
        ...u, 
        isDeleted: u.is_deleted || true 
      }));
      const allUsers = [...activeUsers, ...trashedUsers];

      setUsers(allUsers);
      setTotalPages(active.data.total_pages);

    } catch (error) {
      console.error("Erreur lors de la récupération des utilisateurs :", error);
      toast.error("Erreur lors du chargement des utilisateurs");
    } finally {
      setLoading(false);
    }
  };

  // Chargement initial
  useEffect(() => {
    fetchUsers(buildFilterParams());
  }, [page]);

  // Gestion des filtres - Adapté à l'API
  const applyFilter = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    const params = {
      q: newFilters.q || "",
      q_name: newFilters.q_name || "",
      q_email: newFilters.q_email || "",
      filter_field: newFilters.role ? "role" : "",
      filter_value: newFilters.role || "",
    };
    
    fetchUsers(params);
  };

  const removeFilter = (key) => {
    const newFilters = { ...filters, [key]: "" };
    setFilters(newFilters);
    
    const params = {
      q: newFilters.q || "",
      q_name: newFilters.q_name || "",
      q_email: newFilters.q_email || "",
      filter_field: newFilters.role ? "role" : "",
      filter_value: newFilters.role || "",
    };
    
    fetchUsers(params);
  };

  const resetAllFilters = () => {
    const resetFilters = {
      role: "",
      q_name: "",
      q_email: "",
      q: "",
    };
    setFilters(resetFilters);
    
    fetchUsers({});
  };

  return (
    <div className="px-6">
      {/* Bouton ajouter admin */}
      <div className="flex justify-end mb-6">
        <button
          onClick={() => navigate("/add-admin")}
          className="bg-[#E8B51E] hover:bg-[#E8B51E]/90 flex items-center gap-2 rounded-xl px-6 py-2.5 text-base font-medium text-black shadow-sm transition-colors"
        >
          <Plus size={18} />
          Ajouter un admin
        </button>
      </div>

      {/* Composant de filtrage réutilisable */}
      <FilterPanel
        filters={filters}
        onFilterChange={applyFilter}
        onFilterRemove={removeFilter}
        onResetAll={resetAllFilters}
        filterConfig={filterConfig}
        show={showFilters}
      />

      {/* Tableau des utilisateurs avec gestion du chargement */}
      {loading ? (
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      ) : !users.length ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun utilisateur trouvé</h3>
          <p className="text-gray-500">
            {Object.values(filters).some(v => v)
              ? "Aucun utilisateur ne correspond à vos critères. Essayez de modifier vos filtres." 
              : "Il n'y a pas encore d'utilisateurs enregistrés dans le système."
            }
          </p>
        </div>
      ) : (
        <DataTable
          title="Liste des utilisateurs"
          columns={columns}
          data={users}
          actions={actions}
          loading={loading}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          onFilter={() => setShowFilters(!showFilters)}
        />
      )}
    </div>
  );
}