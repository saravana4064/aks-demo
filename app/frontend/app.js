const nameEl = document.getElementById("name");
const ipEl = document.getElementById("ip");
const statusEl = document.getElementById("status");
const refreshButton = document.getElementById("refresh");

async function loadSystem() {
  refreshButton.disabled = true;
  statusEl.classList.remove("error");
  statusEl.textContent = "Checking this host…";

  try {
    const response = await fetch("/api/system");
    if (!response.ok) {
      throw new Error("Backend returned " + response.status);
    }
    const info = await response.json();
    nameEl.textContent = info.name;
    ipEl.textContent = info.ip;
    statusEl.textContent = "Updated just now";
  } catch (error) {
    nameEl.textContent = "Unavailable";
    ipEl.textContent = "Unavailable";
    statusEl.classList.add("error");
    statusEl.textContent = error.message;
  } finally {
    refreshButton.disabled = false;
  }
}

refreshButton.addEventListener("click", loadSystem);
loadSystem();
