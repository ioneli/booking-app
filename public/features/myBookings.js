import { fetchMyBookings, deleteBooking } from "../services/api.js";

export default async function loadMyBookings(app) {
  const data = await fetchMyBookings(app.token);

  const container = document.getElementById("myBookings");
  container.innerHTML = "";

  if (!data.length) {
    container.innerHTML = "<p>No bookings</p>";
    return;
  }

  data.forEach(b => {
    const div = document.createElement("div");

    const date = new Date(b.date).toLocaleDateString();

    div.innerHTML = `
      ${date} - ora: ${b.slot}
      <button>Delete</button>
    `;

    const btn = div.querySelector("button");

    btn.onclick = async () => {
      if (!confirm("Delete booking?")) return;

      await deleteBooking(b._id, app.token);

      app.loadCalendar();
      loadMyBookings(app);
    };

    container.appendChild(div);
  });
}
