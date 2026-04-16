// ===== BOOKINGS =====

export async function fetchCalendar(month, token) {
  const res = await fetch(`/api/bookings/calendar?month=${month}`, {
    headers: { Authorization: token }
  });

  return res.json();
}

export async function fetchSlots(date, token) {
  const res = await fetch(`/api/bookings/slots?date=${date}`, {
    headers: { Authorization: token }
  });

  return res.json();
}

export async function createBooking(date, slot, token, userId) {
  const res = await fetch("/api/bookings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify({ date, slot, userId })
  });

  return res.json();
}

//------ Delete book
export async function fetchMyBookings(token) {
  const res = await fetch("/api/bookings", {
    headers: { Authorization: token }
  });

  return res.json();
}

export async function deleteBooking(id, token) {
  const res = await fetch(`/api/bookings/${id}`, {
    method: "DELETE",
    headers: { Authorization: token }
  });

  return res.json();
}
//================
// login
//===============
export async function login(email, password) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  return res.json();
}

//==================
// register
//================
export async function register(email, password) {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  return res.json();
}


//======== admin time
export async function fetchAdminBookings(token, userId = "", page = 1) {
  const res = await fetch(
    `/api/admin/bookings?userId=${userId}&page=${page}`,
    {
      headers: { Authorization: token }
    }
  );

  return res.json();
}

export async function fetchUsers(token) {
  const res = await fetch("/api/admin/users", {
    headers: { Authorization: token }
  });
  return res.json();
}

export async function deleteAnyBooking(id, token) {
  const res = await fetch(`/api/admin/bookings/${id}`, {
    method: "DELETE",
    headers: { Authorization: token }
  });
  return res.json();
}
//======ban
//======
export async function banUser(userId, token) {
  const res = await fetch(`/api/admin/users/${userId}/ban`, {
    method: "POST",
    headers: { Authorization: token },
  })
 
  return  res.json();
}

//=======unban
//=======
export async function unBanUser(userId, token) {
  const res = await fetch(`/api/admin/users/${userId}/unban`, {
    method: "POST",
    headers: { Authorization: token }
  });
  return res.json();
}

export async function adminCreateBooking(data, token) {
  const res = await fetch("/api/admin/bookings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify(data)
  });
  return res.json();
}
