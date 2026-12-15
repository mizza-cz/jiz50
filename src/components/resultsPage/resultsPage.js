const resultsFilterButton = document.querySelector(".js-results-filter");
const resultsFilterClose = document.querySelector(".js-results-filter-close");
const resultsMobileFilter = document.querySelector(".js-results-mobile-filter");

if (resultsFilterButton && resultsMobileFilter) {
  resultsFilterButton.addEventListener("click", function () {
    resultsMobileFilter.classList.add("is-open");
    resultsMobileFilter.setAttribute("aria-hidden", "false");
    resultsFilterButton.setAttribute("aria-expanded", "true");

    document.body.style.overflow = "hidden";
  });
}

if (resultsFilterClose && resultsMobileFilter) {
  resultsFilterClose.addEventListener("click", function () {
    resultsMobileFilter.classList.remove("is-open");
    resultsMobileFilter.setAttribute("aria-hidden", "true");

    if (resultsFilterButton) {
      resultsFilterButton.setAttribute("aria-expanded", "false");
    }

    document.body.style.overflow = "";
  });
}

function toggleResultsRow() {
  const row = this.closest(".resultsPageMobileRow");
  if (!row) return;

  const expand = !row.classList.contains("is-open");
  document.querySelectorAll(".resultsPageMobileRow.is-open").forEach((openRow) => {
    openRow.classList.remove("is-open");
    const button = openRow.querySelector(".js-results-row");
    if (button) button.setAttribute("aria-expanded", "false");
  });

  row.classList.toggle("is-open", expand);
  this.setAttribute("aria-expanded", String(expand));
}
