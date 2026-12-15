function setInfoAccordionState(button, expanded) {
  button.setAttribute("aria-expanded", String(expanded));
  const panel = button.nextElementSibling;
  if (panel && panel.classList.contains("infoAccordion__content")) {
    panel.toggleAttribute("inert", !expanded);
  }
}

function toggleInfoAccordion() {
  const expand = this.getAttribute("aria-expanded") !== "true";
  if (expand) {
    document.querySelectorAll('.js-info-accordion[aria-expanded="true"]').forEach((other) => {
      const accordion = other.closest(".infoAccordion");
      if (!accordion || !accordion.contains(this)) {
        setInfoAccordionState(other, false);
      }
    });
  }
  setInfoAccordionState(this, expand);
}

function initInfoAccordion(button) {
  setInfoAccordionState(button, button.getAttribute("aria-expanded") === "true");
  button.addEventListener("click", toggleInfoAccordion);
}
