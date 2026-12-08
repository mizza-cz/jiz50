document.querySelectorAll(".programPage").forEach((page) => {
  const tabs = page.querySelectorAll(".js-program-tab");
  const panels = page.querySelectorAll(".js-program-panel");

  const events = page.querySelectorAll(".js-program-event");
  const details = page.querySelectorAll("[data-event-detail]");

  const program = page.querySelector(".programPage__program");
  const detailWrapper = page.querySelector(".js-program-detail");
  const detailClose = page.querySelector(".js-program-detail-close");
  const backdrop = page.querySelector(".js-program-backdrop");

  const closeDetail = () => {
    if (program) {
      program.classList.remove("is-detail-open");
    }

    if (detailWrapper) {
      detailWrapper.classList.remove("is-open");
    }

    if (backdrop) {
      backdrop.classList.remove("is-open");
    }

    document.body.classList.remove("is-program-detail-open");
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const target = this.dataset.tab;

      tabs.forEach((item) => {
        item.classList.toggle("is-active", item === this);
      });

      panels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.panel === target);
      });

      closeDetail();
    });
  });

  events.forEach((event) => {
    event.addEventListener("click", function () {
      const target = this.dataset.event;

      events.forEach((item) => {
        item.classList.toggle("is-active", item === this);
      });

      details.forEach((detail) => {
        detail.classList.toggle(
          "is-active",
          detail.dataset.eventDetail === target
        );
      });

      if (window.innerWidth < 992) {
        if (program) {
          program.classList.add("is-detail-open");
        }

        if (detailWrapper) {
          detailWrapper.classList.add("is-open");
        }

        if (backdrop) {
          backdrop.classList.add("is-open");
        }

        document.body.classList.add("is-program-detail-open");
      }
    });
  });

  if (detailClose) {
    detailClose.addEventListener("click", function () {
      closeDetail();
    });
  }

  if (backdrop) {
    backdrop.addEventListener("click", function () {
      closeDetail();
    });
  }

  page.querySelectorAll(".js-program-day").forEach((day) => {
    day.addEventListener("click", function () {
      page.querySelectorAll(".js-program-day").forEach((item) => {
        item.classList.remove("is-active");
      });

      this.classList.add("is-active");

      closeDetail();
    });
  });
});
