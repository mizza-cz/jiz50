const startListFilterButton = document.querySelector(
  ".js-startlist-filter"
);

const startListFilterClose = document.querySelector(
  ".js-startlist-filter-close"
);

const startListMobileFilter = document.querySelector(
  ".js-startlist-mobile-filter"
);

if (startListFilterButton && startListMobileFilter) {
  startListFilterButton.addEventListener("click", function () {
    startListMobileFilter.classList.add("is-open");

    startListMobileFilter.setAttribute(
      "aria-hidden",
      "false"
    );

    startListFilterButton.setAttribute(
      "aria-expanded",
      "true"
    );

    document.body.style.overflow = "hidden";
  });
}

if (startListFilterClose && startListMobileFilter) {
  startListFilterClose.addEventListener("click", function () {
    startListMobileFilter.classList.remove("is-open");

    startListMobileFilter.setAttribute(
      "aria-hidden",
      "true"
    );

    if (startListFilterButton) {
      startListFilterButton.setAttribute(
        "aria-expanded",
        "false"
      );
    }

    document.body.style.overflow = "";
  });
}