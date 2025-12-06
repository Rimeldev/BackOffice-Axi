import api from "./api";

export async function addAdmin({ email, firstname, lastname, username }) {
  return api
    .post("api/user/admin/add", {
      json: {
        email,
        firstname,
        lastname,
        username,
      },
    })
    .json();
}
