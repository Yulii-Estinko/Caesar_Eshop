const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const productCards = [...document.querySelectorAll(".product-card")];
const noResults = document.querySelector("#no-results");

function filterProducts(query) {
  const normalizedQuery = query.trim().toLowerCase();
  let visibleCount = 0;

  productCards.forEach((card) => {
    const name = card.dataset.name.toLowerCase();
    const description = card.textContent.toLowerCase();
    const matches = !normalizedQuery || name.includes(normalizedQuery) || description.includes(normalizedQuery);

    card.hidden = !matches;
    if (matches) {
      visibleCount += 1;
    }
  });

  noResults.hidden = visibleCount !== 0;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterProducts(searchInput.value);
});

searchInput.addEventListener("input", () => {
  filterProducts(searchInput.value);
});

document.querySelectorAll(".header-actions button").forEach((button) => {
  button.addEventListener("click", () => {
    button.blur();
  });
});
