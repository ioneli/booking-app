import { fetchUsers, adminCreateBooking } from "../../services/api.js";

export default async function adminCreateBookingUI(app) {
  const users = await fetchUsers(app.token);

  const select = document.createElement("select");

  users.forEach(u => {
    const opt = document.createElement("option");
    opt.value = u._id;
    opt.textContent = u.email;
    select.appendChild(opt);
  });

  document.body.appendChild(select);

  app.selectedUser = select.value;

  select.onchange = () => {
    app.selectedUser = select.value;
  };
}
