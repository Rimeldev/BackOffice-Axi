import DataTable from '../components/DataTable';
import FilterPanel from '../components/FilterPanel';
import { Eye, Edit, Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import toast from "react-hot-toast";
import { getAllStands, updateStandStatus, deleteStand, getDeletedStands } from "../services/dashboardService";
import { useNavigate } from "react-router-dom";

const StandsRecents = () => {
  const [stands, setStands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();

  // États des filtres
  const [filters, setFilters] = useState({
    q_enterprise: "",
    q_status: "",
    q_city: "",
  });

  // Configuration des filtres
  const filterConfig = [
    {
      key: 'q_enterprise',
      type: 'input',
      label: 'Nom du stand',
      placeholder: 'Nom du stand...'
    },
    {
      key: 'q_status',
      type: 'select',
      label: 'Statut',
      options: [
        { value: '', label: 'Tous les statuts' },
        { value: 'approved', label: 'Validé' },
        { value: 'pending', label: 'En attente' }
      ]
    },
    {
      key: 'q_city',
      type: 'input',
      label: 'Ville',
      placeholder: 'Ville...'
    }
  ];

  // Définition des colonnes
  const columns = [
    { header: "Stand", accessor: "name" },
    { header: "Statut", accessor: "status" },
    { header: "Emplacement", accessor: "emplacement" },
    { header: "Revenu", accessor: "revenu" },
    { header: "Date d'inscription", accessor: "dateInscription" }
  ];

  // Actions
  const handleValidate = async (standId) => {
    try {
      toast.loading("Validation en cours...");
      await updateStandStatus(standId, "approved");
      toast.dismiss();
      toast.success("Stand validé avec succès !");
      fetchStands(buildFilterParams());
    } catch (error) {
      toast.dismiss();
      toast.error("Erreur lors de la validation");
      console.error(error);
    }
  };

  const handleDelete = async (standId) => {
    try {
      const confirmDelete = window.confirm(
        "Êtes-vous sûr de vouloir supprimer ce stand ? Cette action est irréversible."
      );
      if (!confirmDelete) return;

      toast.loading("Suppression en cours...");
      await deleteStand(standId);
      toast.dismiss();
      toast.success("Stand supprimé avec succès !");
      fetchStands(buildFilterParams());
    } catch (error) {
      toast.dismiss();
      toast.error("Erreur lors de la suppression");
      console.error(error);
    }
  };

  const actions = [
    {
      icon: Edit,
      label: "Valider",
      variant: "view",
      show: (row) => !row.isDeleted && row.rawStatus === "pending",
      onClick: (row) => handleValidate(row.id)
    },
    {
      icon: Eye,
      label: "Activité",
      variant: "edit",
      onClick: (row) => navigate(`/stands/${row.id}`)
    },
    {
      icon: Trash2,
      label: "",
      variant: "delete",
      show: (row) => !row.isDeleted,
      onClick: (row) => handleDelete(row.id)
    }
  ];

  // Transformer les données
  const transformStandsData = (standsData) => {
    return standsData.map((s) => {
      let onlineDot = "";
      if (s.online_code === 1) onlineDot = "bg-green-500";
      else if (s.online_code === 2) onlineDot = "bg-yellow-500";

      return {
        id: s.id,
        rawStatus: s.status,
        isDeleted: s.isDeleted,
        name: (
          <div className="flex items-center gap-2">
            {onlineDot && <span className={`h-2.5 w-2.5 rounded-full ${onlineDot}`}></span>}
            <span className={s.isDeleted ? "line-through text-gray-400" : ""}>
              {s.enterprise_name}
            </span>
            {s.isDeleted && (
              <span className="ml-2 px-2 py-0.5 bg-red-600 text-white text-xs rounded">
                Supprimé
              </span>
            )}
          </div>
        ),
        status: s.status === "approved" ? "Validé" : "En attente",
        statusColor: s.status === "approved" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700",
        emplacement: s.address || "-",
            revenu: s.revenu ? `$${s.revenu}` : "$0",
        dateInscription: new Date(s.created_at).toLocaleDateString("fr-FR"),
      };
    });
  };

  // Construire les paramètres de filtrage
  const buildFilterParams = () => {
    const params = {};
    if (filters.q_enterprise) params.q_enterprise = filters.q_enterprise;
    if (filters.q_status) params.q_status = filters.q_status;
    if (filters.q_city) params.q_city = filters.q_city;
    return params;
  };

  // Charger les stands
  const fetchStands = async (filterParams = {}) => {
    setLoading(true);
    try {
      const params = {
        page: 1,
        per_page: 10,
        ...filterParams
      };

      const [active, deleted] = await Promise.all([
        getAllStands(params),
        getDeletedStands(params)
      ]);

      const activeStands = active.stands.map(s => ({ ...s, isDeleted: false }));
      const deletedStands = deleted.stands.map(s => ({ ...s, isDeleted: true }));
      const allStands = [...activeStands, ...deletedStands];
      const transformed = transformStandsData(allStands);

      setStands(transformed);
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors du chargement des stands");
    } finally {
      setLoading(false);
    }
  };

  // Chargement initial
  useEffect(() => {
    fetchStands();
  }, []);

  // Gestion des filtres
  const applyFilter = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    const params = {};
    if (newFilters.q_enterprise) params.q_enterprise = newFilters.q_enterprise;
    if (newFilters.q_status) params.q_status = newFilters.q_status;
    if (newFilters.q_city) params.q_city = newFilters.q_city;
    
    fetchStands(params);
  };

  const removeFilter = (key) => {
    const newFilters = { ...filters, [key]: "" };
    setFilters(newFilters);
    
    const params = {};
    if (newFilters.q_enterprise) params.q_enterprise = newFilters.q_enterprise;
    if (newFilters.q_status) params.q_status = newFilters.q_status;
    if (newFilters.q_city) params.q_city = newFilters.q_city;
    
    fetchStands(params);
  };

  const resetAllFilters = () => {
    setFilters({
      q_enterprise: "",
      q_status: "",
      q_city: "",
    });
    fetchStands();
  };

  return (
    <div className='px-6'>
      {/* Composant de filtrage réutilisable */}
      <FilterPanel
        filters={filters}
        onFilterChange={applyFilter}
        onFilterRemove={removeFilter}
        onResetAll={resetAllFilters}
        filterConfig={filterConfig}
        show={showFilters}
      />

      {/* Tableau */}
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
      ) : !stands.length ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun stand trouvé</h3>
          <p className="text-gray-500">
            {Object.values(filters).some(v => v)
              ? "Aucun stand ne correspond à vos critères. Essayez de modifier vos filtres." 
              : "Il n'y a pas encore de stands enregistrés dans le système."
            }
          </p>
        </div>
      ) : (
        <DataTable
          title="Stands récents"
          columns={columns}
          data={stands}
          actions={actions}
          onFilter={() => setShowFilters(!showFilters)}
          addButtonLabel="Ajouter un stand"
        />
      )}
    </div>
  );
};

export default StandsRecents;