import api from "./api";

/* 📌 1. Dashboard Stats */
export async function getdashboardStats() {
  try {
    const res = await api.get("api/statistics/dashboard").json();
    return res.data;
  } catch (error) {
    console.error("Erreur lors du chargement des statistiques :", error);
    throw error;
  }
}

/* 📌 2. Stands actifs */
export async function getAllStands(params = {}) {
  try {
    const res = await api.get("api/stand/all", { searchParams: params }).json();

    if (!res.success) throw new Error(res.message);

    return {
      stands: res.data.stands_data ?? [],
      pagination: {
        page: res.data.page,
        per_page: res.data.per_page,
        total: res.data.total,
        total_pages: res.data.total_pages,
      }
    };

  } catch (error) {
    console.error("getAllStands error:", error);
    throw error;
  }
}

/* 📌 3. Stands supprimés */
export async function getDeletedStands(params = {}) {
  try {
    const res = await api.get("api/stand/trashed", { searchParams: params }).json();

    if (!res.success) throw new Error(res.message);

    return {
      stands: res.data.stands_data ?? [],
      pagination: {
        page: res.data.page,
        per_page: res.data.per_page,
        total: res.data.total,
        total_pages: res.data.total_pages,
      }
    };

  } catch (error) {
    console.error("getDeletedStands error:", error);
    throw error;
  }
}

/* 📌 4. Update status */
export async function updateStandStatus(standId, newStatus = "approved") {
  return api.put(`api/stand/${standId}/status/update`, {
    json: {
      reason: "Validé par l'administrateur",
      status: newStatus,
    }
  }).json();
}

/* 📌 5. Delete stand */
export async function deleteStand(standId) {
  const res = await api.delete(`api/stand/${standId}/delete`).json();
  return res;
}

export const getStandDetail = async (standId) => {
  try {
    const res = await api.get(`api/stand/${standId}/get`).json();
    return res;
  } catch (error) {
    console.error("Erreur getStandDetail :", error);
    throw error;
  }
};

export async function restoreStand(standId) {
  return api.put(`api/stand/${standId}/restore`).json();
}
