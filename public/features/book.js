import { createBooking } from "../services/api.js";

export default async function book(date, time, app) {
  if (!confirm(`Book ${time}?`)) return;
 
  const isAdmin = app.role === "admin";
  const userId = isAdmin ? app.selectedUser : undefined;

  if (isAdmin && !userId) {
    alert("Select a user first!");
    return;
  }

  try {
    const data = await createBooking(date, time, app.token, userId);

    alert(data?.msg || "Booked!");

    app.closeModal();
    app.loadCalendar();
    app.loadMyBookings();

  } catch (err) {
    console.error("BOOK ERROR:", err);
    alert(err.message);
  }
}
