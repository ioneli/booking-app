import loadCalendar from "/features/calendar.js"
import openDay from "/features/modal.js"
import book from "/features/book.js"
import closeModal from "/features/close.js"
import loadMyBookings from "/features/myBookings.js";
import loadAdminBookings from "/features/admin/adminBookings.js";
import { login, register, fetchUsers } from "/services/api.js";
import loadUsers from "./features/admin/adminUsers.js";

// ===== CONFIG =====

//initial state
let token = localStorage.getItem("token");
let role = localStorage.getItem("role");

// ===== DOM =====

const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const slotsDiv = document.getElementById("slots");
const modalDate = document.getElementById("modalDate");
const closeBtn = document.getElementById("closeBtn")

//====== register handle ===

document.getElementById("registerBtn").onclick = async () => {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  const data = await register(email, password);

  if (data.msg) {
    alert(data.msg);
  } else {
    alert("Registered! Now login.");
  }
};

//====== login handle =======

document.getElementById("loginBtn").onclick = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const data = await login(email, password);

  if (!data.token) {
    alert("autentificare esuata, Fa-ti cont daca nu ai!");
    return;
  }

  token = data.token;

  // decode simplu JWT
  const payload = JSON.parse(atob(token.split(".")[1]));
  role = payload.role;

  localStorage.setItem("token", token);
  localStorage.setItem("role", role);

  startApp();
};

//========= startApp ===========

async function startApp() {
  
  document.getElementById("login").style.display = "none";
  document.getElementById("app").style.display = "block";
  const today = new Date();
  const app = { 
    token,
    role,
    slotsDiv,
    modal,
    modalDate,
    book: (date, time) => book(date, time, app),
    selectedUser: null,
    closeModal: () => closeModal(app),
    loadCalendar: () => loadCalendar(app, openDay),
    loadAdminBookings: () => loadAdminBookings(app),
    loadUsers: () => loadUsers(app),  
    loadMyBookings: () => loadMyBookings(app),
    page:1,
    currentMonth:today.getMonth() + 1,
    currentYear: today.getFullYear(),

  };
  app.usersDiv = document.getElementById("users");

  closeBtn.addEventListener("click", () => app.closeModal());

  if (role === "admin") {
  app.loadUsers(app);
  document.getElementById("adminPanel").style.display = "block";
  app.users = await fetchUsers(token);
  app.loadAdminBookings(); 
  document.getElementById("myBookings").style.display = "none";
  }
  else{
   app.loadMyBookings(); 
  }
  document.getElementById("loadMore")
  .addEventListener("click", () => {
  app.page++;
  app.loadAdminBookings()});

  app.loadCalendar();
 
  
  document.getElementById("prevMonth").addEventListener("click",()=>{

   app.currentMonth--;

  if(app.currentMonth<1){
  app.currentMonth = 12;
  app.currentYear--;
  }
  app.loadCalendar();
  });

  
  document.getElementById("nextMonth").addEventListener("click",()=>{
 
   app.currentMonth++;

 if(app.currentMonth>12){
  app.currentMonth = 1;
  app.currentYear++;
  }
  app.loadCalendar();
  });


}
//===== AUTO LOGIN ====

if (token) {
  startApp();
}

//==== Logout =========

document.getElementById("logoutBtn").onclick = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");

  location.reload(); // simplu și eficient
};



