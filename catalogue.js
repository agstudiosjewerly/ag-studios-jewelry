
const grid = document.querySelector("#product-grid");
const categoryGrid = document.querySelector("#category-grid");
const categoryHome = document.querySelector("#category-home");
const collection = document.querySelector("#collection");
const collectionTitle = document.querySelector("#collection-title");
const statusFilters = document.querySelector("#status-filters");
const emptyState = document.querySelector("#empty-state");

const categories = [
  "All",
  "Earrings",
  "Rings",
  "Bracelets",
  "Necklaces",
  "Pendants"
];

let selectedCategory = "All";
let selectedStatus = "All";

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

function showCategory(category) {
  selectedCategory = category;
  selectedStatus = "All";

  categoryHome.hidden = true;
  collection.hidden = false;

  collectionTitle.textContent =
    category === "All" ? "All pieces" : category;

  renderStatusFilters();
  renderProducts();

  window.scrollTo({ top: 0, behavior: "smooth" });
}


function renderCategories() {
  const categoryImages = {
    "All": "assets/products/all.jpg",
    "Earrings": "assets/products/earrings.jpg",
    "Rings": "assets/products/rings.jpg",
    "Bracelets": "assets/products/bracelets.jpg",
    "Necklaces": "assets/products/necklaces.jpg",
    "Pendants": "assets/products/pendants.jpg"
  };

  categoryGrid.innerHTML = categories.map(category => `
    <button class="category-card"
      data-category="${category}"
      style="background-image: url('${categoryImages[category]}')">
      <span>${category}</span>
      <span class="category-arrow">↗</span>
    </button>
  `).join("");
}


function renderStatusFilters() {
  const statuses = ["All", "Available", "Sold"];

  statusFilters.innerHTML = statuses.map(status => `
    <button
      class="filter-button ${selectedStatus === status ? "active" : ""}"
      data-status="${status}">
      ${status}
    </button>
  `).join("");
}

function renderProducts() {
  let visible = selectedCategory === "All"
    ? products
    : products.filter(product =>
        product.category === selectedCategory
      );

  if (selectedStatus !== "All") {
    visible = visible.filter(product =>
      (product.status || "Available") === selectedStatus
    );
  }

  emptyState.hidden = visible.length > 0;

  grid.innerHTML = visible.map(product => `
    <a class="product-card"
       href="product.html?id=${encodeURIComponent(product.id)}">
      <div class="card-image">
        <img src="${product.images[0]}"
             alt="${product.name}"
             loading="lazy">
        <span class="view-piece">View piece ↗</span>
      </div>
      <div class="card-meta">
        <div>
          <h3>${product.name}</h3>
          <p>${product.category}</p>
          <p>${product.status || "Available"}</p>
        </div>
        <span class="card-price">${product.price}</span>
      </div>
    </a>
  `).join("");
}

categoryGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (button) showCategory(button.dataset.category);
});

statusFilters.addEventListener("click", event => {
  const button = event.target.closest("[data-status]");
  if (!button) return;

  selectedStatus = button.dataset.status;
  renderStatusFilters();
  renderProducts();
});

document.querySelector("#back-to-categories")
  .addEventListener("click", () => {
    collection.hidden = true;
    categoryHome.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

renderCategories();
