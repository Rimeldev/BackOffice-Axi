import { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';

/**
 * Composant de panneau de filtres réutilisable
 * 
 * @param {Object} props
 * @param {Object} props.filters - État actuel des filtres
 * @param {Function} props.onFilterChange - Callback appelé quand un filtre change
 * @param {Function} props.onFilterRemove - Callback appelé quand on supprime un filtre
 * @param {Function} props.onResetAll - Callback pour réinitialiser tous les filtres
 * @param {Array} props.filterConfig - Configuration des filtres à afficher
 * @param {boolean} props.show - Afficher ou cacher le panneau
 */
const FilterPanel = ({
  filters,
  onFilterChange,
  onFilterRemove,
  onResetAll,
  filterConfig = [],
  show = false,
}) => {
  const [openDropdown, setOpenDropdown] = useState(null);

  // Vérifier si des filtres sont actifs
  const hasActiveFilters = Object.values(filters).some(value => value !== "" && value !== null);

  // Gérer le changement d'un filtre
  const handleFilterChange = (key, value) => {
    onFilterChange(key, value);
    setOpenDropdown(null);
  };

  // Rendu d'un filtre selon son type
  const renderFilter = (config) => {
    switch (config.type) {
      case 'input':
        return (
          <div key={config.key} className="flex-1 min-w-[200px]">
            <input
              type={config.inputType || 'text'}
              placeholder={config.placeholder || config.label}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E8B51E]"
              value={filters[config.key] || ''}
              onChange={(e) => handleFilterChange(config.key, e.target.value)}
            />
          </div>
        );

      case 'select':
        return (
          <div key={config.key} className="relative">
            <button
              onClick={() => setOpenDropdown(openDropdown === config.key ? null : config.key)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2 whitespace-nowrap"
            >
              {filters[config.key] 
                ? config.options.find(opt => opt.value === filters[config.key])?.label || config.label
                : config.label
              }
              <ChevronDown className="w-4 h-4" />
            </button>
            {openDropdown === config.key && (
              <div className="absolute top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                {config.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleFilterChange(config.key, option.value)}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg ${
                      filters[config.key] === option.value ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        );

      case 'date':
        return (
          <div key={config.key} className="flex-1 min-w-[200px]">
            <input
              type="date"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E8B51E]"
              value={filters[config.key] || ''}
              onChange={(e) => handleFilterChange(config.key, e.target.value)}
            />
          </div>
        );

      default:
        return null;
    }
  };

  // Obtenir le label à afficher pour un filtre actif
  const getFilterLabel = (config, value) => {
    if (config.type === 'select') {
      const option = config.options.find(opt => opt.value === value);
      return option ? option.label : value;
    }
    return value;
  };

  if (!show) return null;

  return (
    <>
      {/* Panneau de filtres */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm mb-4">
        <h3 className="font-semibold text-gray-900 mb-3">Filtres de recherche</h3>
        <div className="flex gap-3 flex-wrap">
          {filterConfig.map(config => renderFilter(config))}
        </div>
      </div>

      {/* Tags des filtres actifs */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 items-center mb-4">
          <span className="text-sm text-gray-600 font-medium">Filtres actifs :</span>
          
          {filterConfig.map((config) => {
            const value = filters[config.key];
            if (!value || value === "") return null;

            return (
              <span 
                key={config.key}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-yellow-400 text-gray-900 rounded-lg text-sm font-medium"
              >
                {getFilterLabel(config, value)}
                <button 
                  onClick={() => onFilterRemove(config.key)} 
                  className="hover:text-gray-700"
                  aria-label={`Supprimer le filtre ${config.label}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </span>
            );
          })}

          <button
            onClick={onResetAll}
            className="text-sm text-gray-600 hover:text-gray-900 underline"
          >
            Réinitialiser tout
          </button>
        </div>
      )}
    </>
  );
};

export default FilterPanel;

// ==========================================
// EXEMPLES D'UTILISATION
// ==========================================

/*
// 1. Configuration simple (StandsRecents.jsx)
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

<FilterPanel
  filters={filters}
  onFilterChange={applyFilter}
  onFilterRemove={removeFilter}
  onResetAll={resetAllFilters}
  filterConfig={filterConfig}
  show={showFilters}
/>

// 2. Configuration avancée (Users.jsx)
const filterConfig = [
  {
    key: 'role',
    type: 'select',
    label: 'Rôle',
    options: [
      { value: '', label: 'Tous les rôles' },
      { value: 'simple', label: 'Simple' },
      { value: 'entreprise', label: 'Entreprise' },
      { value: 'admin', label: 'Admin' }
    ]
  },
  {
    key: 'status',
    type: 'select',
    label: 'État',
    options: [
      { value: '', label: 'Tous les états' },
      { value: 'actif', label: 'Actif' },
      { value: 'supprimé', label: 'Supprimé' },
      { value: 'vérifié', label: 'Vérifié' }
    ]
  },
  {
    key: 'email',
    type: 'input',
    inputType: 'email',
    label: 'Email',
    placeholder: 'Email...'
  },
  {
    key: 'username',
    type: 'input',
    label: 'Nom d\'utilisateur',
    placeholder: 'Nom d\'utilisateur...'
  }
];

// 3. Avec filtre de date
const filterConfig = [
  {
    key: 'start_date',
    type: 'date',
    label: 'Date de début'
  },
  {
    key: 'end_date',
    type: 'date',
    label: 'Date de fin'
  }
];
*/