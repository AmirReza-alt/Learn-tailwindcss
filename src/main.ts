import "./styles/style.css";

document.addEventListener("DOMContentLoaded", () => {
  const year: string = new Date().getFullYear().toString();
  const yearEl: HTMLTimeElement = document.getElementById(
    "year"
  ) as HTMLTimeElement;
  yearEl.setAttribute("datetime", year);
  yearEl.textContent = year;
});
