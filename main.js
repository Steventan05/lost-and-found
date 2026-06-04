
const ITEMS = [
  {
    id: "itm-001",
    name: "Wireless Earbuds",
    category: "Electronics",
    dateFound: "2026-03-15", 
    location: "A1708",
    status: "Available",     // Available or Claimed
    imageUrl: "https://www.digimap.co.id/cdn/shop/files/Airpods_PDP_Image_Position-4__WWEN.jpg?"
  },

  {
    id: "itm-002",
    name: "Black Wallet",
    category: "Accessories",
    dateFound: "2026-04-18",
    location: "Library & Knowledge Center ",
    status: "Available",
    imageUrl: "https://www.russ.co.id/cdn/shop/files/ginee_20231115114106953_4334064915_1000x.png?"
  },
    // mau nambah item lagi copas yg atas ganti name and stuff for now
];

const grid = document.getElementById("itemsGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const sortBy = document.getElementById("sortBy");
const chips = document.getElementById("categoryChips");
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

let state = { query: "", category: "All", status: "Any", sort: "newest" };

function formatDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
}

function itemCard(item) {
  const statusClass = item.status === "Available" ? "tag--green" : "tag--gray";
  return `
    <article class="card" data-category="${item.category}" data-status="${item.status}">
      <div class="card__media">
        <img
          src="${item.imageUrl || ""}"
          alt="${item.name}"
          loading="lazy"
          referrerpolicy="no-referrer"
          onerror="this.src='[via.placeholder.com](https://via.placeholder.com/600x400?text=Image+not+available)';"
        />
        <span class="tag ${statusClass}">${item.status}</span>
      </div>
      <div class="card__body">
        <div class="card__title">${item.name}</div>
        <div class="card__meta">
          <span class="meta__item">
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.11 0 2-.89 2-2V6a2 2 0 0 0-2-2m0 16H5V9h14z"/></svg>
            ${formatDate(item.dateFound)}
          </span>
          <span class="meta__item">
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7m0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>
            ${item.location}
          </span>
        </div>
      </div>
    </article>
  `;
}

function applyFilters(items) {
  const q = state.query.trim().toLowerCase();
  return items
    .filter(it => state.category === "All" || it.category === state.category)
    .filter(it => state.status === "Any" || it.status === state.status)
    .filter(it => !q || it.name.toLowerCase().includes(q) || it.location.toLowerCase().includes(q) || it.category.toLowerCase().includes(q))
    .sort((a, b) => {
      if (state.sort === "name") return a.name.localeCompare(b.name);
      if (state.sort === "oldest") return new Date(a.dateFound) - new Date(b.dateFound);
      return new Date(b.dateFound) - new Date(a.dateFound); // newest
    });
}

function render() {
  const filtered = applyFilters(ITEMS);
  grid.innerHTML = filtered.map(itemCard).join("");
  emptyState.hidden = filtered.length > 0;
}

// Wire up controls
searchInput?.addEventListener("input", e => { state.query = e.target.value; render(); });
statusFilter?.addEventListener("change", e => { state.status = e.target.value; render(); });
sortBy?.addEventListener("change", e => { state.sort = e.target.value; render(); });
chips?.addEventListener("click", e => {
  const btn = e.target.closest(".chip"); if (!btn) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("chip--active"));
  btn.classList.add("chip--active");
  state.category = btn.dataset.category || "All";
  render();
});

render();
