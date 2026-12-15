if (
  typeof window.jQuery !== "undefined" &&
  typeof window.jQuery.fn.select2 !== "undefined"
) {
  $(".js-select").each(function () {
    const select = $(this);
    const isMultiple = this.multiple;
    const isTags = select.data("tags") === true;
    const noResults = select.attr("data-no-results");

    select.select2({
      width: "100%",
      placeholder: select.data("placeholder") || "",
      closeOnSelect: !isMultiple,
      allowClear: false,
      minimumResultsForSearch: Infinity,
      ...(noResults && { language: { noResults: () => noResults } }),

      templateResult: function (option) {
        if (!option.id) {
          return option.text;
        }

        const optionEl = document.createElement("span");
        optionEl.className = "customSelectOption";

        const check = document.createElement("span");
        check.className = "customSelectOption__check";

        const text = document.createElement("span");
        text.className = "customSelectOption__text";
        text.textContent = option.text;

        optionEl.appendChild(check);
        optionEl.appendChild(text);

        return optionEl;
      },
    });
    /* MOBILE: po výběru zavřít multiselect */
    if (isMultiple) {
      select.on("select2:select", function () {
        if (window.innerWidth < 992) {
          select.select2("close");
        }
      });
    }
    const select2Container = select.next(".select2-container");
    const selection = select2Container.find(".select2-selection");

    /*
     * Multiple Select2 nemá vlastní arrow.
     * Přidáme stejnou strukturu jako používá single select.
     */
    if (isMultiple && !selection.find(".select2-selection__arrow").length) {
      selection.append(`
        <span
          class="select2-selection__arrow"
          role="presentation"
        >
          <b role="presentation"></b>
        </span>
      `);
    }

    if (!isMultiple) {
      return;
    }

    /*
     * Inline input necháme kvůli placeholderu,
     * ale vyhledávání probíhá až v dropdownu.
     */
    const selectionSearch = select2Container.find(".select2-search__field");

    selectionSearch.attr("readonly", true);

    /*
     * Dropdown search pro multiple
     */
    select.on("select2:open", function () {
      const select2 = select.data("select2");
      const dropdown = select2.$dropdown.find(".select2-dropdown")[0];

      if (!dropdown) {
        return;
      }

      let searchWrap = dropdown.querySelector(".customSelectDropdownSearch");

      if (!searchWrap) {
        searchWrap = document.createElement("div");
        searchWrap.className = "customSelectDropdownSearch";

        const searchField = document.createElement("div");
        searchField.className = "customSelectDropdownSearch__field";

        const searchIcon = document.createElement("span");
        searchIcon.className = "customSelectDropdownSearch__icon";

        const searchInput = document.createElement("input");

        searchInput.type = "search";
        searchInput.className = "customSelectDropdownSearch__input";

        searchInput.autocomplete = "off";

        searchInput.placeholder =
          select.data("search-placeholder") ||
          select.data("placeholder") ||
          "Začněte psát";

        searchInput.setAttribute(
          "aria-label",
          select.data("placeholder") || searchInput.placeholder
        );

        searchField.appendChild(searchIcon);
        searchField.appendChild(searchInput);

        searchWrap.appendChild(searchField);

        dropdown.insertBefore(searchWrap, dropdown.firstChild);

        searchInput.addEventListener("input", function () {
          select2.trigger("query", { term: this.value });
        });

        if (isTags) {
          searchInput.addEventListener("keydown", function (event) {
            if (event.isComposing || event.keyCode === 229) return;

            // Select2 zpracuje výběr i návrat fokusu do původního pole.
            if (["Enter", "ArrowUp", "ArrowDown", "Escape"].includes(event.key)) {
              event.preventDefault();
              if (event.key === "Enter" && !this.value.trim()) return;
              selectionSearch.trigger(
                $.Event("keydown", { which: event.which })
              );
            }
          });

          select.on("select2:select", function () {
            searchInput.value = "";
            if (select2.isOpen()) {
              select2.trigger("query", { term: "" });
              searchInput.focus();
            }
          });
        }
      }

      const searchInput = searchWrap.querySelector(
        ".customSelectDropdownSearch__input"
      );

      if (!searchInput) {
        return;
      }

      searchInput.value = "";

      setTimeout(function () {
        searchInput.focus();
      }, 0);
    });
  });
}
