const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

function readTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem("pocketTasks") || "[]");
    return Array.isArray(saved) ? saved.filter(t =>
      t && typeof t.text === "string" && typeof t.done === "boolean"
    ) : [];
  } catch { return []; }
}

let tasks = readTasks();

function saveTasks() {
  try {
    localStorage.setItem("pocketTasks", JSON.stringify(tasks));
  } catch {
    alert("Could not save tasks. Your browser storage may be full or disabled.");
  }
  updateStats();
}

function updateStats() {
  totalTasks.textContent = tasks.length;
  completedTasks.textContent = tasks.filter(task => task.done).length;
}

function renderTasks() {
  taskList.replaceChildren();

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No tasks yet. Add your first task!";
    empty.style.cssText = "padding:15px 0;color:#718579;font-size:14px";
    taskList.appendChild(empty);
  }

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark task complete");
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const span = document.createElement("span");
    span.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete " + task.text);
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter(item => item.id !== task.id);
      saveTasks();
      renderTasks();
    });

    li.append(checkbox, span, deleteButton);
    taskList.appendChild(li);
  });
  updateStats();
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()), text, done: false });
  saveTasks();
  renderTasks();
  taskInput.value = "";
  taskInput.focus();
});

const notesInput = document.getElementById("notesInput");
const saveMessage = document.getElementById("saveMessage");
try { notesInput.value = localStorage.getItem("pocketNotes") || ""; } catch {}

let noteTimer;
notesInput.addEventListener("input", () => {
  saveMessage.textContent = "Saving...";
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => {
    try {
      localStorage.setItem("pocketNotes", notesInput.value);
      saveMessage.textContent = "Saved on this device ✓";
    } catch {
      saveMessage.textContent = "Unable to save. Browser storage may be unavailable.";
    }
  }, 350);
});

let installPrompt = null;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
  if (!installPrompt) return;
  await installPrompt.prompt();
  installPrompt = null;
  installBtn.hidden = true;
});
window.addEventListener("appinstalled", () => {
  installBtn.hidden = true;
});

function updateConnection() {
  document.getElementById("connectionStatus").textContent =
    navigator.onLine ? "You are online" : "You are offline";
}
window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);
updateConnection();

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.error("Service worker registration failed:", error));
  });
}
renderTasks();
