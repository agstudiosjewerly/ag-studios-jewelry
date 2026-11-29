const grid = document.querySelector("#product-grid");
const filters = document.querySelector("#filters");
const emptyState = document.querySelector("#empty-state");

document.querySelector("#year").textContent = new Date().getFullYear();

const categories = ["All", ...new Set(products.map(product => product.category))];

function renderFilters() {
  filters.innerHTML = categories.map((category, index) =>
    `<button class="filter-button ${index === 0 ? "active" : ""}" data-category="${category}">${category}</button>`
  ).join("");

  filters.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    filters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.category);
  });
}

function renderProducts(category = "All") {
  const visible = category === "All"
    ? products
    : products.filter(product => product.category === category);

  emptyState.hidden = visible.length > 0;
  grid.innerHTML = visible.map(product => `
    <a class="product-card" href="product.html?id=${encodeURIComponent(product.id)}">
      <div class="card-image">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
        <span class="view-piece">View piece ↗</span>
      </div>
      <div class="card-meta">
        <div><h3>${product.name}</h3><p>${product.category}</p></div>
        <span class="card-price">${product.price}</span>
      </div>
    </a>
  `).join("");
}

renderFilters();
renderProducts();
