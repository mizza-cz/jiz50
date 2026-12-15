const startListFilterButton = document.querySelector(".js-startlist-filter");
const startListFilterClose = document.querySelector(".js-startlist-filter-close");
const startListMobileFilter = document.querySelector(".js-startlist-mobile-filter");

if (startListFilterButton && startListMobileFilter && startListFilterClose) {
  const desktop = window.matchMedia("(min-width: 62em)");

  function setFilterOpen(open) {
    startListMobileFilter.classList.toggle("is-open", open);
    startListMobileFilter.setAttribute("aria-hidden", String(!open));
    startListFilterButton.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  startListFilterButton.addEventListener("click", () => setFilterOpen(true));
  startListFilterClose.addEventListener("click", () => setFilterOpen(false));

  desktop.addEventListener("change", function (event) {
    if (event.matches && startListMobileFilter.classList.contains("is-open")) {
      setFilterOpen(false);
    }
  });
}
