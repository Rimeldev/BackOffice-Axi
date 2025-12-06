import api from "./api";

export async function getAllActivities({
  page = 1,
  per_page = 10,
  q = "",
  sort_field = "",
  sort_direction = "",
}) {
  return api
    .get("api/activity/all", {
      searchParams: {
        page,
        per_page,
        q,
        sort_field,
        sort_direction,
      },
    })
    .json();
}