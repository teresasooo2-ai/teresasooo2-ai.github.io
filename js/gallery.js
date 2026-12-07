(function () {
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".site-nav");

  if (nav) {
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        const box = document.querySelector(".nav-check");
        if (box) box.checked = false;
      }
    });
  }

  const works = Array.from(document.querySelectorAll(".work"));
  if (!works.length || !header) return;

  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.innerHTML =
    '<button class="lb-close" type="button">Close</button>' +
    '<button class="lb-prev" type="button" aria-label="Previous work">Prev</button>' +
    '<button class="lb-next" type="button" aria-label="Next work">Next</button>' +
    '<form method="dialog">' +
    '<img alt="">' +
    '<figcaption><h2></h2><p></p></figcaption>' +
    "</form>";
  document.body.appendChild(dialog);

  const img = dialog.querySelector("img");
  const title = dialog.querySelector("h2");
  const meta = dialog.querySelector("p");
  let index = 0;

  function show(next) {
    index = (next + works.length) % works.length;
    const work = works[index];
    const source = work.querySelector("img");
    img.src = source.currentSrc || source.src;
    img.alt = source.alt;
    title.textContent = work.dataset.title || "";
    meta.textContent = work.dataset.meta || "";
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
  }

  works.forEach(function (work, i) {
    const button = work.querySelector(".work-open");
    if (!button) return;
    const label = work.dataset.title ? "View " + work.dataset.title : "View work";
    button.setAttribute("aria-label", label);
    button.addEventListener("click", function () {
      show(i);
    });
  });

  dialog.querySelector(".lb-close").addEventListener("click", function () {
    dialog.close();
  });
  dialog.querySelector(".lb-prev").addEventListener("click", function () {
    show(index - 1);
  });
  dialog.querySelector(".lb-next").addEventListener("click", function () {
    show(index + 1);
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
    }
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", function () {
    document.body.style.overflow = "";
  });
})();
