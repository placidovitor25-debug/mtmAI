const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#main-nav");

if (menuButton instanceof HTMLButtonElement && siteNav instanceof HTMLElement) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
  });
}
