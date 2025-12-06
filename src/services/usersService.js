import api from "./api";

export async function getAllUsers({
  page = 1,
  per_page = 10,
  q = "",
  q_name = "",
  q_email = "",
  sort_field = "",
  sort_direction = "",
    role = "", 
  filter_field = "",
  filter_value = "",
  q_username = "",
}) {
  return api
    .get("api/user/all", {
      searchParams: {
        page,
        per_page,
        q,
        q_name,
        q_email,
        sort_field,
        sort_direction,
        filter_field,
          role,
        filter_value,
        q_username,
      },
    })
    .json();
}


export async function getTrashedUsers({
  page = 1,
  per_page = 10,
  q = "",
  q_name = "",
  q_email = "",
  sort_field = "",
  sort_direction = "",
  filter_field = "",
  filter_value = "",
}) {
  return api
    .get("api/user/trashed", {
      searchParams: {
        page,
        per_page,
        q,
        q_name,
        q_email,
        sort_field,
        sort_direction,
        filter_field,
        filter_value,
      },
    })
    .json();
}

export async function deleteUser(userId) {
  return api
    .delete(`api/user/${userId}/delete`)
    .json();
}

export const getUser = async (id) => {
  const res = await api.get(`api/user/${id}/get`).json();
  return res.data;  // <- retourner juste les données utilisateur
};


export const restoreUser = (id) =>
  api.put(`api/user/${id}/restore`).json();

export const toggleUserActivation = (id) =>
  api.put(`api/user/${id}/de-or-activate`).json();