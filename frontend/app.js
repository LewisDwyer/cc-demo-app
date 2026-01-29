const API_BASE_URL = ""; // Leave empty - backend serves frontend statically

const listEl = document.getElementById("shout-list");
const formEl = document.getElementById("shout-form");
const statusEl = document.getElementById("status");

function setStatus(message, type = "info") {
  statusEl.textContent = message;
  statusEl.dataset.type = type;
}

async function fetchShouts() {
  const res = await fetch(`${API_BASE_URL}/api/shouts`);
  const data = await res.json();
  listEl.innerHTML = "";
  data.items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${escapeHtml(item.name)}</strong> — ${escapeHtml(item.message)} <span>${new Date(item.created_at).toLocaleString()}</span>`;
    listEl.appendChild(li);
  });
}

formEl.addEventListener("submit", async (event) => {
  event.preventDefault();
  setStatus("Posting...", "info");

  const payload = {
    name: formEl.name.value,
    message: formEl.message.value
  };

  const res = await fetch(`${API_BASE_URL}/api/shouts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const err = await res.json();
    setStatus(err.error || "Something went wrong", "error");
    return;
  }

  formEl.reset();
  setStatus("Posted!", "success");
  await fetchShouts();
});

function escapeHtml(input) {
  return String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

fetchShouts().catch(() => setStatus("Could not load shouts", "error"));
