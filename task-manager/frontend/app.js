const form = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const tasksEl = document.getElementById("tasks");
const errorEl = document.getElementById("error");
const healthEl = document.getElementById("health");

function text(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}

function showError(message) {
  errorEl.hidden = !message;
  errorEl.textContent = message || "";
}

function render(tasks) {
  document.getElementById("empty")?.remove();
  if (tasks.length === 0) {
    tasksEl.hidden = true;
    tasksEl.innerHTML = "";
    const empty = document.createElement("p");
    empty.id = "empty";
    empty.className = "empty";
    empty.textContent = "No tasks yet.";
    tasksEl.after(empty);
    return;
  }
  tasksEl.hidden = false;
  tasksEl.innerHTML = tasks.map((task) => `
    <li class="${task.completed ? "done" : ""}" data-id="${text(task.id)}">
      <input type="checkbox" ${task.completed ? "checked" : ""} aria-label="Mark ${text(task.title)} complete">
      <span class="title">${text(task.title)}</span>
      <button class="delete" type="button">Delete</button>
    </li>
  `).join("");
}

async function loadTasks() {
  const response = await fetch("/api/tasks");
  if (!response.ok) {
    throw new Error("Could not load tasks");
  }
  render(await response.json());
}

async function checkHealth() {
  try {
    const response = await fetch("/health");
    if (!response.ok) {
      throw new Error("down");
    }
    healthEl.textContent = "Healthy";
    healthEl.className = "health ok";
  } catch {
    healthEl.textContent = "Unavailable";
    healthEl.className = "health down";
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  showError("");
  const button = form.querySelector("button");
  button.disabled = true;
  try {
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: titleInput.value.trim() }),
    });
    if (!response.ok) {
      throw new Error("Could not add the task");
    }
    titleInput.value = "";
    await loadTasks();
  } catch (error) {
    showError(error.message);
  } finally {
    button.disabled = false;
    titleInput.focus();
  }
});

tasksEl.addEventListener("click", async (event) => {
  const item = event.target.closest("li");
  if (!item) {
    return;
  }
  const id = item.dataset.id;
  showError("");
  try {
    if (event.target.classList.contains("delete")) {
      const response = await fetch("/api/tasks/" + id, { method: "DELETE" });
      if (!response.ok && response.status !== 204) {
        throw new Error("Could not delete the task");
      }
    } else if (event.target.type === "checkbox") {
      const response = await fetch("/api/tasks/" + id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: event.target.checked }),
      });
      if (!response.ok) {
        throw new Error("Could not update the task");
      }
    } else {
      return;
    }
    await loadTasks();
  } catch (error) {
    showError(error.message);
  }
});

loadTasks().catch((error) => showError(error.message));
checkHealth();
setInterval(checkHealth, 10000);
