import { fetchSlots } from "../services/api.js";

export default async function openDay(date, element, app) {
   
    app.slotsDiv.innerHTML = "";


  //only admin

 if (app.role === "admin") {
    const select = document.createElement("select");

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select user...";
    placeholder.disabled = true;
    placeholder.selected = true;

    select.appendChild(placeholder);

    app.users.forEach(u => {
      const opt = document.createElement("option");
      opt.value = u._id;
      opt.textContent = u.email;
      select.appendChild(opt);
    });

    select.onchange = () => {
      app.selectedUser = select.value;
      console.log("SELECTED USER:", app.selectedUser);
    };

    app.slotsDiv.appendChild(select);
  }

  // highlight
  document.querySelectorAll(".day").forEach(d =>
    d.classList.remove("selected")
  );
  const day = element.closest(".day");
  day.classList.add("selected");

  const slots = await fetchSlots(date, app.token);

  app.modalDate.innerText = new Date(date).toDateString();

  if (slots.every(s => s.taken)) {
    app.slotsDiv.innerHTML = "<p>Full day</p>";
  }

  slots.forEach(s => {
    const btn = document.createElement("button");

    btn.innerText = s.time;

    if (s.taken) {
      btn.disabled = true;
    } else {
    btn.onclick = () => app.book(date, s.time);
    }

    app.slotsDiv.appendChild(btn);
  });

 app.modal.style.display = "block";
}
