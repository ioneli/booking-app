import { fetchUsers, banUser, unBanUser } from "../../services/api.js";
import renderUsers from "./renderUsers.js";

export default async function loadUsers(app) {
  const users = await fetchUsers(app.token);
  app.allUsers = users;
  renderUsers(users,app);
  let timeout;
  document.getElementById("userSearch").oninput = (e) =>{
  const value = e.target.value.toLowerCase();

  const filtered = app.allUsers.filter(u =>
  u.email.toLowerCase().includes(value)
);
  renderUsers(filtered, app);
};


  if(!Array.isArray(users)){
  
console.log("not admin", users);
return;
}

  const container = document.getElementById("users");
 
  container.innerHTML = "";

  users.forEach(u => {
    const div = document.createElement("div");

    div.innerHTML = `
      ${u.email}:(${u.banned ? "BANNED" : "ACTIVE"})
      <button>${u.banned ? "Unban" : "Ban"}</button>
    `;

    div.querySelector("button").onclick = async () => {
    
     if(u.banned){
      await unBanUser(u._id, app.token);
     }else{
       await banUser(u._id, app.token);
    };
    loadUsers(app);
    };

    container.appendChild(div);
  });
}
