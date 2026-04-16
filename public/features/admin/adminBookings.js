import { fetchAdminBookings, deleteAnyBooking } from "../../services/api.js";


export default async function loadAdminBookings(app, userId = "") {
    const res = await fetchAdminBookings(app.token, userId, app.page);

    const container = document.getElementById("adminBookings");
    if(app.page ===1){container.innerHTML="";}
    
    res.forEach(b => {
    const div = document.createElement("div");
    
    div.innerHTML = `
    ${new Date(b.date).toLocaleDateString()}
    - <span class="user-email" data-id="${b.user._id}" style="cursor:pointer;color:blue">
      ${b.user.email}
    </span>
    - ora: ${b.slot}
    <button class="delete-btn">Delete</button>
    `;

    div.querySelector("button").onclick = async () => {
      await deleteAnyBooking(b._id, app.token);
      container.innerHTML = "";
      app.page = 1;
      loadAdminBookings(app);
     };
    // click pe email
    div.querySelector(".user-email").onclick = () => {
    app.page = 0;
    loadAdminBookings(app, b.user._id);
    container.innerHTML = 
    `<button onclick="location.reload()">vezi toate</button>`;
    };
   
    container.appendChild(div);
  });



if (!res.length) {
  document.getElementById("loadMore").style.display = "none";
}
}
