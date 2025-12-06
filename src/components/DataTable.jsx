import React, { useState } from "react";
import {
  Filter,
  ChevronDown,
  MoreHorizontal,
} from "lucide-react";
import { ActionButton } from "../components/ui/Button";

// Composant principal du tableau réutilisable
const DataTable = ({
  title,
  columns,
  data,
  actions,
  onFilter,
  maxDirectActions = 2,
  itemsPerPage = 5,
  showPagination = true,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [showActions, setShowActions] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const toggleActions = (id) => {
    setShowActions(showActions === id ? null : id);
  };

  // Gestion du clic sur le bouton filtrer
  const handleFilterClick = () => {
    setShowFilters(!showFilters);
    if (onFilter) {
      onFilter();
    }
  };

  // Calcul de la pagination
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = data.slice(startIndex, endIndex);

  return (
    <div className="w-full bg-white border border-[#E5E7EB] rounded-lg shadow">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB]">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <div className="flex items-center gap-3">
          {onFilter && (
            <button
              onClick={handleFilterClick}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E8B51E] rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter size={18} />
              <span className="font-medium">Filtrer</span>
              <ChevronDown 
                size={16} 
                className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} 
              />
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-[#E5E7EB] bg-[#F9FAFB] border-b">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase"
                >
                  {column.header}
                </th>
              ))}
              {actions && (
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentData.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gray-50">
                {columns.map((column, colIndex) => (
                  <td key={colIndex} className="px-4 py-4">
                    {column.render ? (
                      column.render(row)
                    ) : column.accessor === "status" ? (
                      // Affichage spécial pour le statut
                      <span
                        className={`px-2 py-1 rounded-full text-sm font-medium ${row.statusColor}`}
                      >
                        {row.status}
                      </span>
                    ) : (
                      <span className="text-sm text-gray-700">
                        {row[column.accessor]}
                      </span>
                    )}
                  </td>
                ))}
                {actions && (
                  <td className="px-4 py-4 relative">
                    {/* Affichage conditionnel selon le nombre d'actions */}
                   {actions.length <= maxDirectActions ? (
                      // Afficher directement les boutons (1 ou 2 actions)
                      <div className="flex items-center gap-2">
                        {actions.filter(action => action.show ? action.show(row) : true).map((action, actionIndex) => (
                          <ActionButton
                            key={actionIndex}
                            icon={action.icon}
                            label={action.label}
                            variant={action.variant}
                            onClick={() => action.onClick(row)}
                            customColor={action.customColor}
                          />
                        ))}
                      </div>
                    ) : (
                      // Afficher le menu avec les trois points (3+ actions)
                      <>
                        <button
                          onClick={() => toggleActions(rowIndex)}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <MoreHorizontal size={20} className="text-gray-500" />
                        </button>

                        {showActions === rowIndex && (
                          <div className="absolute right-0 mt-2 w-auto bg-white rounded-lg shadow-lg border border-gray-200 z-10 p-2">
                            <div className="flex items-center gap-2">
                              {actions.filter(action => action.show ? action.show(row) : true).map((action, actionIndex) => (
                                <ActionButton
                                  key={actionIndex}
                                  icon={action.icon}
                                  label={action.label}
                                  variant={action.variant}
                                  onClick={() => {
                                    action.onClick(row);
                                    setShowActions(null); // Fermer le menu après clic
                                  }}
                                  customColor={action.customColor}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer avec pagination */}
      {showPagination && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-[#E5E7EB]">
          <div className="text-sm text-gray-500">
            Affichage de {startIndex + 1} à {Math.min(endIndex, data.length)}{" "}
            sur {data.length} résultats
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Précédent
            </button>
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`px-3 py-1 text-sm rounded ${
                  currentPage === index + 1
                    ? "bg-black text-white"
                    : "border border-gray-300 hover:bg-gray-50"
                }`}
              >
                {index + 1}
              </button>
            ))}
            <button
              onClick={() =>
                setCurrentPage(Math.min(totalPages, currentPage + 1))
              }
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Suivant
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;