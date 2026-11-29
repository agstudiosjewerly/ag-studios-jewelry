const params = new URLSearchParams(window.location.search);
const product = products.find(item => item.id === params.get("id"));
const container = document.querySelector("#product-detail");
document.querySelector("#year").textContent = new Date().getFullYear();

if (!product) {
  document.title = "Piece not found — AG";
  container.innerHTML = `<div class="not-found"><h1>Piece not found</h1><p>This listing may have been removed.</p><a class="text-link" href="index.html#collection">Return to collection</a></div>`;
} else {
  document.title = `${product.name} — AG Vintage Silver`;
  container.innerHTML = `
    <div class="detail-gallery">
      ${product.images.map((image, index) => `
        <button class="gallery-image" type="button" aria-label="View photograph ${index + 1}">
          <img src="${image}" alt="${product.name}, photograph ${index + 1}">
        </button>
      `).join("")}
    </div>
    <section class="detail-info">
      <p class="eyebrow">${product.category} · AG COLLECTION</p>
      <h1>${product.name}</h1>
      <p class="detail-price">${product.price}</p>
      <p class="detail-description">${product.description}</p>
      <dl class="spec-list">
        <div><dt>Material</dt><dd>${product.material}</dd></div>
        <div><dt>Condition</dt><dd>${product.condition}</dd></div>
        <div><dt>Measurements</dt><dd>${product.dimensions}</dd></div>
      </dl>
      <a class="inquiry-button" href="mailto:hello@yourbrand.com?subject=${encodeURIComponent("Inquiry about " + product.name)}">Inquire about this piece ↗</a>
      <p class="fine-print">Replace the inquiry email in product-page.js with your business email.</p>
    </section>
  `;

  document.querySelectorAll(".gallery-image").forEach(button => {
    button.addEventListener("click", () => button.classList.toggle("expanded"));
  });
}
