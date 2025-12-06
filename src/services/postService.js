import api from './api';

// Service pour les publications
export const postService = {
  /**
   * Récupérer toutes les publications avec pagination et filtres
   * @param {Object} params - Paramètres de requête
   * @param {number} params.page - Numéro de page
   * @param {number} params.per_page - Nombre de publications par page
   * @param {string} params.sort_field - Champ de tri
   * @param {string} params.sort_direction - Direction du tri (asc/desc)
   * @param {string} params.q - Recherche globale
   * @param {boolean} params.include_deleted - Inclure les publications supprimées
   */
  getAll: async (params = {}) => {
    try {
      const searchParams = {};
      
      if (params.page) searchParams.page = params.page;
      if (params.per_page) searchParams.per_page = params.per_page;
      if (params.sort_field) searchParams.sort_field = params.sort_field;
      if (params.sort_direction) searchParams.sort_direction = params.sort_direction;
      if (params.q) searchParams.q = params.q;
      // Ne pas envoyer include_deleted si false pour éviter les problèmes avec l'API
      if (params.include_deleted === true) searchParams.include_deleted = 'true';

      const response = await api.get('api/post/all', {
        searchParams,
        timeout: 60000, // 60 secondes au lieu de 30
        retry: {
          limit: 1,
          statusCodes: [408, 500, 502, 503, 504]
        }
      }).json();
      
      return response;
    } catch (error) {
      console.error('Erreur lors de la récupération des publications:', error);
      
      // Gérer spécifiquement le timeout
      if (error.name === 'TimeoutError') {
        throw new Error('La requête a pris trop de temps. Veuillez réessayer.');
      }
      
      if (error.response) {
        const errorData = await error.response.json().catch(() => ({}));
        throw new Error(errorData.message || `Erreur ${error.response.status}`);
      }
      
      throw new Error('Erreur de connexion au serveur');
    }
  },

  /**
   * Récupérer uniquement les publications supprimées (corbeille)
   * @param {Object} params - Paramètres de requête
   * @param {number} params.page - Numéro de page
   * @param {number} params.per_page - Nombre de publications par page
   * @param {string} params.sort_field - Champ de tri
   * @param {string} params.sort_direction - Direction du tri (asc/desc)
   * @param {string} params.q - Recherche globale
   */
  getTrashed: async (params = {}) => {
    try {
      const searchParams = {};
      
      if (params.page) searchParams.page = params.page;
      if (params.per_page) searchParams.per_page = params.per_page;
      if (params.sort_field) searchParams.sort_field = params.sort_field;
      if (params.sort_direction) searchParams.sort_direction = params.sort_direction;
      if (params.q) searchParams.q = params.q;

      const response = await api.get('api/post/trashed', {
        searchParams,
        timeout: 60000,
        retry: {
          limit: 1,
          statusCodes: [408, 500, 502, 503, 504]
        }
      }).json();
      
      return response;
    } catch (error) {
      console.error('Erreur lors de la récupération des publications supprimées:', error);
      
      if (error.name === 'TimeoutError') {
        throw new Error('La requête a pris trop de temps. Veuillez réessayer.');
      }
      
      if (error.response) {
        const errorData = await error.response.json().catch(() => ({}));
        throw new Error(errorData.message || `Erreur ${error.response.status}`);
      }
      
      throw new Error('Erreur de connexion au serveur');
    }
  },

  /**
   * Récupérer une publication par son ID
   * @param {string} postId - ID de la publication
   */
  getById: async (postId) => {
    try {
      const response = await api.get(`api/post/${postId}`, {
        timeout: 30000
      }).json();
      return response;
    } catch (error) {
      console.error('Erreur lors de la récupération de la publication:', error);
      throw error;
    }
  },

  /**
   * Supprimer (bloquer) une publication
   * @param {string} postId - ID de la publication
   */
  delete: async (postId) => {
    try {
      const response = await api.delete(`api/post/${postId}/delete`, {
        timeout: 30000
      }).json();
      return response;
    } catch (error) {
      console.error('Erreur lors de la suppression de la publication:', error);
      if (error.response) {
        const errorData = await error.response.json().catch(() => ({}));
        throw new Error(errorData.message || `Erreur ${error.response.status}`);
      }
      throw new Error('Erreur lors de la suppression');
    }
  },

  /**
   * Restaurer une publication supprimée
   * @param {string} postId - ID de la publication
   */
  restore: async (postId) => {
    try {
      const response = await api.put(`api/post/${postId}/restore`, {
        timeout: 30000
      }).json();
      return response;
    } catch (error) {
      console.error('Erreur lors de la restauration de la publication:', error);
      if (error.response) {
        const errorData = await error.response.json().catch(() => ({}));
        throw new Error(errorData.message || `Erreur ${error.response.status}`);
      }
      throw new Error('Erreur lors de la restauration');
    }
  }
};

// Service pour les commentaires
export const commentService = {
  /**
   * Récupérer les commentaires d'une publication
   * @param {string} postId - ID de la publication
   */
  getByPost: async (postId) => {
    try {
      const response = await api.get(`api/post/${postId}/comments`, {
        timeout: 30000
      }).json();
      return response;
    } catch (error) {
      console.error('Erreur lors de la récupération des commentaires:', error);
      throw error;
    }
  }
};

// Service pour les stands
export const standService = {
  /**
   * Récupérer tous les stands
   */
  getAll: async (params = {}) => {
    try {
      const response = await api.get('api/stand/all', {
        searchParams: params,
        timeout: 30000
      }).json();
      return response;
    } catch (error) {
      console.error('Erreur lors de la récupération des stands:', error);
      throw error;
    }
  }
};