document.querySelectorAll(".jaar").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

const menuKnop = document.getElementById("menu-knop");

if (menuKnop) {
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuKnop.checked) {
      menuKnop.checked = false;
      menuKnop.focus();
    }
  });
}

const zoekVeld = document.getElementById("zoek");
const projecten = document.querySelectorAll(".projecten .project");
const aantal = document.getElementById("zoek-aantal");
const geenResultaat = document.getElementById("geen-resultaat");
const filters = document.querySelectorAll(".filter-keuze");

function toonProjecten() {
  const woord = zoekVeld.value.trim().toLowerCase();
  let zichtbaar = 0;

  projecten.forEach(function (project) {
    const tekst = project.dataset.zoek || project.textContent.toLowerCase();
    project.hidden = woord !== "" && !tekst.includes(woord);

    if (project.offsetParent !== null) {
      zichtbaar++;
    }
  });

  aantal.textContent = zichtbaar === 1 ? "1 project" : zichtbaar + " projecten";
  geenResultaat.hidden = zichtbaar !== 0;
}

if (zoekVeld && projecten.length > 0) {
  zoekVeld.addEventListener("input", toonProjecten);
  filters.forEach(function (filter) {
    filter.addEventListener("change", toonProjecten);
  });

  const zoekParam = new URLSearchParams(window.location.search).get("zoek");
  if (zoekParam) {
    zoekVeld.value = zoekParam;
  }

  toonProjecten();
}

if (typeof GLightbox === "function" && document.querySelector(".foto")) {
  GLightbox({
    selector: ".foto",
    loop: true
  });
}
