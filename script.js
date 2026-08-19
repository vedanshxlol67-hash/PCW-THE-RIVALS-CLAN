const search = document.getElementById("wikiSearch");
const cards = document.querySelectorAll(".wiki-card");

search.addEventListener("input", () => {
  const q = search.value.toLowerCase().trim();

  cards.forEach(card => {
    const text = (card.innerText + " " + card.dataset.search).toLowerCase();
    card.style.display = text.includes(q) ? "block" : "none";
  });
});

function openInfo(title) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal(event) {
  if (!event || event.target.id === "modal" || event.target.classList.contains("close")) {
    document.getElementById("modal").classList.add("hidden");
  }
}

function sendChat() {
  const input = document.getElementById("chatInput");
  const box = document.getElementById("chatMessages");
  const text = input.value.trim();

  if (!text) return;

  const p = document.createElement("p");
  p.innerHTML = "<strong>You:</strong> " + escapeHTML(text);
  box.appendChild(p);
  input.value = "";
  box.scrollTop = box.scrollHeight;
}

function askAI() {
  const input = document.getElementById("aiInput");
  const box = document.getElementById("aiMessages");
  const text = input.value.trim();

  if (!text) return;

  const user = document.createElement("p");
  user.innerHTML = "<strong>You:</strong> " + escapeHTML(text);
  box.appendChild(user);

  const bot = document.createElement("p");
  bot.innerHTML = "<strong>PCW AI:</strong> This is the demo version. Once we connect the real AI, I can answer Rivals questions using the PCW wiki.";
  box.appendChild(bot);

  input.value = "";
  box.scrollTop = box.scrollHeight;
}

document.getElementById("tradeForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("tradeName").value.trim();
  const offer = document.getElementById("tradeOffer").value.trim();
  const want = document.getElementById("tradeWant").value.trim();

  const post = document.createElement("article");
  post.className = "trade-post";
  post.innerHTML = `
    <strong>${escapeHTML(name)}</strong>
    <p>Offering: ${escapeHTML(offer)}</p>
    <p>Looking for: ${escapeHTML(want)}</p>
  `;

  document.getElementById("tradePosts").prepend(post);
  event.target.reset();
});

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

document.getElementById("chatInput").addEventListener("keydown", e => {
  if (e.key === "Enter") sendChat();
});

document.getElementById("aiInput").addEventListener("keydown", e => {
  if (e.key === "Enter") askAI();
});
