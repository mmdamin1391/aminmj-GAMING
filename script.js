const languageBtn = document.getElementById("languageBtn");
const searchInput = document.getElementById("gameSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const gameCards = document.querySelectorAll(".game-card");
const noResults = document.getElementById("noResults");

let currentLanguage = "fa";
let currentFilter = "all";

function updateLanguage() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "fa" ? "rtl" : "ltr";

  document.querySelectorAll("[data-fa][data-en]").forEach((element) => {
    element.innerHTML = element.getAttribute(`data-${currentLanguage}`);
  });

  document.querySelectorAll("[data-placeholder-fa]").forEach((element) => {
    element.placeholder = element.getAttribute(`data-placeholder-${currentLanguage}`);
  });

  languageBtn.textContent = currentLanguage === "fa" ? "EN" : "FA";
  applyFilters();
}

languageBtn.addEventListener("click", () => {
  currentLanguage = currentLanguage === "fa" ? "en" : "fa";
  updateLanguage();
});

function applyFilters() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  gameCards.forEach((card) => {
    const matchesCategory = currentFilter === "all" ||
      card.dataset.category.split(" ").includes(currentFilter);
    const matchesSearch = card.dataset.title.toLowerCase().includes(searchTerm);
    const visible = matchesCategory && matchesSearch;

    card.hidden = !visible;
    if (visible) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);
