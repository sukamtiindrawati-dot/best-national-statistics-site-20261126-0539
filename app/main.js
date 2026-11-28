// main.js — titik masuk situs Data Desa.
// Membaca hash rute dan merender halaman; berpindah halaman tanpa
// memuat ulang, tanpa permintaan jaringan.

import { render } from "./views.js";

const app = document.getElementById("app");

function currentRoute() {
  return window.location.hash || "#/";
}

function go() {
  render(currentRoute(), app);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", go);
go();
