// JavaScript para activar el menú
const toggleBtn = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu ul");

toggleBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
});
