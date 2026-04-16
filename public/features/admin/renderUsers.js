export default function renderUsers(users,app){
const container = app.usersDiv;
container.innerHTML="";

users.forEach(u=>{
const div = document.createElement("div");

const text = document.createElement("span");
text.textContent = `${u.email} - ${u.banned?"Banned":"Active"}`;

const btn = document.createElement("button");
btn.textContent = u.banned ? "Unban":"Ban";

btn.addEventListener("click", ()=>{
if(u.banned){
unBanUser(u._id, app.token);
}else{
banUser(u._id, app.token);
}
loadUsers(app);
});

div.appendChild(text);
div.appendChild(btn);
container.appendChild(div);

});
};

