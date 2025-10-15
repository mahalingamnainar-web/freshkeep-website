// ---------- LOGIN ----------
function loginUser(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // Simple demo credentials
  if (username === "admin" && password === "1234") {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("login-error").textContent = "Invalid username or password!";
  }
}

// ---------- LOGOUT ----------
function logoutUser() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

// ---------- ACCESS CONTROL ----------
if (window.location.pathname.includes("dashboard.html")) {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "index.html";
  }
}

// ---------- DASHBOARD DATA ----------
function randomValue(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function updateDashboard() {
  const humidityEl = document.getElementById("humidity");
  const tempEl = document.getElementById("temperature");
  const spaceEl = document.getElementById("space");

  if (humidityEl && tempEl && spaceEl) {
    humidityEl.textContent = randomValue(55, 90) + "%";
    tempEl.textContent = randomValue(5, 15) + "°C";
    spaceEl.textContent = randomValue(20, 90) + "%";
  }
}

setInterval(updateDashboard, 3000);
