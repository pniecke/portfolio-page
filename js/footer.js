const currentYear = document.querySelector(".current-year");

export function showCurrentYear() {
    currentYear.textContent = new Date().getFullYear();
}
