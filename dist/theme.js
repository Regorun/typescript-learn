"use strict";
const toggleButton = document.getElementById("themeToggle");
if (toggleButton) {
    toggleButton.addEventListener("click", () => {
        const body = document.body;
        if (body.classList.contains("dark")) {
            body.classList.remove("dark");
            body.classList.add("light");
            localStorage.setItem("theme", "light");
        }
        else {
            body.classList.remove("light");
            body.classList.add("dark");
            localStorage.setItem("theme", "dark");
        }
    });
}
window.onload = () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        document.body.classList.add(savedTheme);
    }
    else {
        document.body.classList.add("light");
    }
};
