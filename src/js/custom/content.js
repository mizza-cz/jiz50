function initContent(root = document) {
  if (!root || !root.querySelectorAll) return;

  // Kořenem může být i samotné nově přidané tlačítko.
  function each(selector, callback) {
    if (root.matches && root.matches(selector)) callback(root);
    root.querySelectorAll(selector).forEach(callback);
  }

  each(".js-info-accordion", initInfoAccordion);
  each(".js-results-row", (button) => {
    button.addEventListener("click", toggleResultsRow);
  });

  each('[data-tooltip]:not([data-bs-toggle="tooltip"])', (element) => {
    element.classList.add("resultsTooltip");
  });

  if (window.bootstrap && window.bootstrap.Tooltip) {
    each('[data-bs-toggle="tooltip"]', (element) => {
      window.bootstrap.Tooltip.getOrCreateInstance(element);
    });
  }

  each(".o-content table, .infoAccordion__text table", (table) => {
    table.classList.add("table");
    if (table.parentElement && table.parentElement.classList.contains("table-responsive")) return;
    wrapContent(table, "table-responsive");
  });

  each(".o-content iframe", (iframe) => {
    if (iframe.closest(".ratio, .infoAccordion__text")) return;
    iframe.removeAttribute("height");
    iframe.removeAttribute("width");
    wrapContent(iframe, "ratio ratio-16x9");
  });
}

function wrapContent(element, className) {
  if (!element.parentNode) return;
  const wrapper = document.createElement("div");
  wrapper.className = className;
  element.parentNode.insertBefore(wrapper, element);
  wrapper.appendChild(element);
}
