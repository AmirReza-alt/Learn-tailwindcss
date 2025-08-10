import "./styles/style.css";

const toggleMenu = (): void => {
  const hamburgerButton: HTMLButtonElement = document.getElementById(
    "hamburger-button",
  ) as HTMLButtonElement;
  const mobileMenu: HTMLElement = document.getElementById(
    "mobile-menu",
  ) as HTMLElement;

  const toggleClassList = (): void => {
    mobileMenu.classList.toggle("hidden");
    mobileMenu.classList.toggle("flex");
    hamburgerButton.classList.toggle("toggle-button");
  };

  hamburgerButton.addEventListener("click", toggleClassList);
  mobileMenu.addEventListener("click", toggleClassList);
};

const copyRightYear = (): void => {
  const year: string = new Date().getFullYear().toString();
  const yearEl: HTMLTimeElement = document.getElementById(
    "year",
  ) as HTMLTimeElement;
  yearEl.setAttribute("datetime", year);
  yearEl.textContent = year;
};

const __init__ = (): void => {
  copyRightYear();
  toggleMenu();
};

document.addEventListener("DOMContentLoaded", () => {
  __init__();
});
