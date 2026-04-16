import { fetchCalendar } from "../services/api.js";

export default async function loadCalendar(app, openDay) {
  const calendar = document.getElementById("calendar");
  const label = document.getElementById("currentMonthLabel");

  const month = `${app.currentYear}-${String(app.currentMonth).padStart(2, "0")}`;

  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const daysHeader = ["L", "M", "M", "J", "V", "S", "D"];

  // Clear previous content
  calendar.innerHTML = "";
  label.innerHTML = `${monthNames[app.currentMonth - 1]} ${app.currentYear}`;

  // Create header row
  const headerRow = document.createElement("div");
  headerRow.classList.add("calendar-header");

  daysHeader.forEach(d => {
    const el = document.createElement("div");
    el.textContent = d;
    headerRow.appendChild(el);
  });

  calendar.appendChild(headerRow);

  // Fetch data
  const data = await fetchCalendar(month, app.token);

  if (!Array.isArray(data)) {
    alert("Error loading calendar");
    return;
  }

  // Calculate first day of month
  const firstDay = new Date(app.currentYear, app.currentMonth - 1, 1);
  let startDay = firstDay.getDay();
  startDay = startDay === 0 ? 6 : startDay - 1; // Monday start

  // Add empty slots
  for (let i = 0; i < startDay; i++) {
    const empty = document.createElement("div");
    empty.classList.add("empty");
    calendar.appendChild(empty);
  }

  // Today / tomorrow logic
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  // Render days
  data.forEach(day => {
    const div = document.createElement("div");
    div.className = "day " + (day.status || "full");

    const date = new Date(day.date);
    div.innerHTML = `<strong>${date.getDate()}</strong><br>
 <small>${date < tomorrow ?  "=": day.slots === 1 ? day.slots + " loc":
 day.slots > 1 ? day.slots + " locuri":
 "închis" }</small>`;

    // Disable past days or full days
    if (date < tomorrow || div.classList.contains("full")) {
      div.classList.add("disabled");
    }

    // Click handler
    if (!div.classList.contains("disabled")) {
      div.onclick = (e) => openDay(day.date, e.target, app);
    }

    calendar.appendChild(div);
  });
}
