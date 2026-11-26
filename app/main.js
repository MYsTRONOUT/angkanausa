// AngkaNusa — router hash dan pengendali halaman.
// Rute: #/ beranda, #/penduduk, #/ekonomi, #/harga, #/kerja, #/daerah.

import { renderDaerah, renderEkonomi, renderHarga, renderHome, renderKerja, renderPenduduk } from "./views.js";

const state = {
  homeChart: "bar",
  econYear: 2024,
  daerahQuery: "",
  daerahSort: "pop",
  daerahDir: -1,
};

const ROUTES = {
  "": renderHome,
  penduduk: renderPenduduk,
  ekonomi: renderEkonomi,
  harga: renderHarga,
  kerja: renderKerja,
  daerah: renderDaerah,
};

const NAV = ["", "penduduk", "ekonomi", "harga", "kerja", "daerah"];

function currentPage() {
  return window.location.hash.replace(/^#\/?/, "").split("/")[0] ?? "";
}

function paint() {
  const page = ROUTES[currentPage()] ? currentPage() : "";
  const render = ROUTES[page];
  document.getElementById("view").innerHTML = render(state);
  document.querySelectorAll(".site-nav a").forEach((a) => {
    const target = a.getAttribute("href").replace(/^#\/?/, "");
    a.classList.toggle("on", target === page);
    if (target === page) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  wire(page);
  window.scrollTo(0, 0);
}

function wire(page) {
  if (page === "") {
    document.querySelectorAll("[data-chart]").forEach((button) => {
      button.addEventListener("click", () => {
        state.homeChart = button.getAttribute("data-chart");
        paint();
      });
    });
  }
  if (page === "ekonomi") {
    document.querySelectorAll("[data-year]").forEach((button) => {
      button.addEventListener("click", () => {
        state.econYear = Number(button.getAttribute("data-year"));
        paint();
      });
    });
  }
  if (page === "daerah") {
    const search = document.getElementById("daerah-search");
    search.addEventListener("input", () => {
      state.daerahQuery = search.value;
      paint();
      const again = document.getElementById("daerah-search");
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });
    document.querySelectorAll("[data-sort]").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.getAttribute("data-sort");
        if (state.daerahSort === key) state.daerahDir *= -1;
        else {
          state.daerahSort = key;
          state.daerahDir = key === "name" ? 1 : -1;
        }
        paint();
      });
    });
  }
}

window.addEventListener("hashchange", paint);
paint();
