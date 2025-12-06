import React, { useState, useEffect } from 'react';
import { Search, Filter, ChevronDown, X, Heart, MessageCircleMore, Eye, Send, Loader2 } from 'lucide-react';
import { postService } from '../services/postService';

export default function Publications() {
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const itemsPerPage = 10;

  const [activeFilters, setActiveFilters] = useState({
    status: null,
    category: null,
    date: null,
    tags: []
  });

  // Fetch publications depuis l'API
  useEffect(() => {
    fetchPublications();
  }, [currentPage]);

  const fetchPublications = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await postService.getAll({
        page: currentPage,
        per_page: itemsPerPage,
        q: searchQuery || undefined
      });
      
      if (result.success) {
        setPublications(result.data.posts_data);
        setTotalPages(result.data.total_pages);
        setTotalResults(result.data.total);
      } else {
        throw new Error(result.message || 'Erreur inconnue');
      }
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des publications');
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBlockPost = async (postId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir bloquer cette publication ?')) {
      return;
    }

    try {
      const result = await postService.delete(postId);
      
      if (result.success) {
        // Recharger les publications après le blocage
        fetchPublications();
      } else {
        throw new Error(result.message || 'Erreur lors du blocage');
      }
    } catch (err) {
      console.error('Erreur lors du blocage:', err);
      alert(err.message || 'Erreur lors du blocage de la publication');
    }
  };

  const handleRestorePost = async (postId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir restaurer cette publication ?')) {
      return;
    }

    try {
      const result = await postService.restore(postId);
      
      if (result.success) {
        // Recharger les publications après la restauration
        fetchPublications();
      } else {
        throw new Error(result.message || 'Erreur lors de la restauration');
      }
    } catch (err) {
      console.error('Erreur lors de la restauration:', err);
      alert(err.message || 'Erreur lors de la restauration de la publication');
    }
  };

  const handleRemoveTag = (tag) => {
    setActiveFilters({
      ...activeFilters,
      tags: activeFilters.tags.filter((t) => t !== tag)
    });
  };

  const handleSearch = () => {
    setCurrentPage(1); // Retour à la page 1 lors d'une nouvelle recherche
    fetchPublications();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Calculs de pagination
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Formater la date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}min`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 7) return `${diffDays}j`;
    return date.toLocaleDateString('fr-FR');
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Titre */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Publications</h1>
        <p className="text-sm text-gray-600 mb-6">
          Suivez toutes les publications récentes et leurs interactions sur la
          plateforme.
        </p>

        {/* Barre de recherche */}
        <div className="flex gap-3 mb-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Rechercher une publication..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E8B51E] rounded-lg hover:bg-gray-50"
          >
            <Filter size={18} />
            <span className="font-medium">Filtrer</span>
            <ChevronDown
              size={16}
              className={`transition-transform ${showFilters ? 'rotate-180' : ''}`}
            />
          </button>

          <button
            onClick={handleSearch}
            className="px-6 py-2 bg-[#E8B51E] hover:bg-[#d4a51a] text-black font-semibold rounded-lg"
          >
            Rechercher
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="p-4 mb-6">
            <div className="flex flex-wrap items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg">
                Statuts <ChevronDown size={14} />
              </button>

              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg">
                Catégorie <ChevronDown size={14} />
              </button>

              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg">
                Date (du – au) <ChevronDown size={14} />
              </button>

              {/* Tags */}
              {activeFilters.tags.map((tag) => (
                <div
                  key={tag}
                  className="flex items-center gap-2 px-3 py-1.5 bg-[#E8B51E] text-black text-sm font-medium rounded-lg"
                >
                  <X
                    size={14}
                    className="cursor-pointer"
                    onClick={() => handleRemoveTag(tag)}
                  />
                  {tag}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PUBLICATIONS */}
        <div className="space-y-6 mt-6">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-[#E8B51E]" />
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-red-500 mb-4">{error}</p>
              <button
                onClick={fetchPublications}
                className="px-6 py-2 bg-[#E8B51E] hover:bg-[#d4a51a] text-black font-semibold rounded-lg"
              >
                Réessayer
              </button>
            </div>
          ) : publications.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500">Aucune publication trouvée</p>
            </div>
          ) : (
            publications.map((pub) => (
            <div
              key={pub.id}
              className="bg-white border border-[#E8B51E] rounded-xl overflow-hidden flex shadow-sm"
            >
              {/* Image */}
              <div className="w-1/3 relative h-[500px]">
                {pub.media_s && pub.media_s.length > 0 ? (
                  <>
                    {pub.media_s[0].file_url.endsWith('.mp4') ? (
                      <video
                        src={pub.media_s[0].file_url}
                        className="w-full h-full object-cover"
                        controls
                      />
                    ) : (
                      <img
                        src={pub.media_s[0].file_url}
                        alt="Publication"
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute top-3 left-3 bg-black/50 text-white px-2 py-1 rounded-full text-xs">
                      1/{pub.media_s.length}
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <p className="text-gray-400">Aucun média</p>
                  </div>
                )}
              </div>

              {/* Contenu */}
              <div className="w-2/3 p-5 flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={pub.stand.profile_image}
                      alt={pub.stand.enterprise_name}
                      className="w-10 h-10 rounded-full object-cover"
                    />

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {pub.stand.enterprise_name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {pub.stand.city}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400">• {formatDate(pub.created_at)}</span>
                  </div>

                  {pub.is_deleted ? (
                    <button 
                      onClick={() => handleRestorePost(pub.id)}
                      className="px-4 py-1.5 bg-green-500 hover:bg-green-600 text-white text-sm rounded-xl"
                    >
                      Restaurer la publication
                    </button>
                  ) : (
                    <button 
                      onClick={() => handleBlockPost(pub.id)}
                      className="px-4 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm rounded-xl"
                    >
                      Bloquer la publication
                    </button>
                  )}
                </div>

                {/* Texte */}
                <p className="text-gray-800 text-sm">
                  {pub.description.length > 150
                    ? `${pub.description.substring(0, 150)}...`
                    : pub.description}
                  {pub.description.length > 150 && (
                    <span className="text-blue-600 cursor-pointer ml-1">lire plus</span>
                  )}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-6 text-black mt-3 font-semibold">
                  <div className="flex items-center gap-1">
                    {pub.media_s[0]?.views_count || 0}
                    <Eye size={20} className="text-yellow-400" />
                  </div>

                  <div className="flex items-center gap-1">
                    {pub.likes_count}
                    <Heart size={20} className="text-red-500" />
                  </div>

                  <div className="flex items-center gap-1">
                    {pub.dislikes_count}
                    <Send size={20} className="text-yellow-400" />
                  </div>

                  <div className="flex items-center gap-1">
                    {pub.comments_count}
                    <MessageCircleMore size={20} className="text-yellow-400" />
                  </div>
                </div>

                {/* Voir commentaires */}
                {pub.comments_count > 0 && (
                  <p className="text-sm text-gray-700 mt-3 font-semibold cursor-pointer">
                    Voir tous les {pub.comments_count} commentaires
                  </p>
                )}
              </div>
            </div>
          ))
          )}

          {/* Footer avec pagination */}
          {!loading && !error && publications.length > 0 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-[#E5E7EB]">
              <div className="text-sm text-gray-500">
                Affichage de {startIndex + 1} à {Math.min(endIndex, totalResults)}{" "}
                sur {totalResults} résultats
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Précédent
                </button>
                {[...Array(totalPages)].map((_, index) => {
                  const pageNum = index + 1;
                  // Afficher seulement quelques pages autour de la page actuelle
                  if (
                    pageNum === 1 ||
                    pageNum === totalPages ||
                    (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={index}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-3 py-1 text-sm rounded ${
                          currentPage === pageNum
                            ? "bg-black text-white"
                            : "border border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  } else if (
                    pageNum === currentPage - 2 ||
                    pageNum === currentPage + 2
                  ) {
                    return <span key={index} className="px-2">...</span>;
                  }
                  return null;
                })}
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
      </div>
    </div>
  );
}