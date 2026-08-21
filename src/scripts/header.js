import { toggleVisibilityOnClick } from "./toggle.js";

const notificationTab = document.querySelector(".notification-tab");
const appTab = document.querySelector(".app-tab");
const menuBar = document.querySelector(".menu-bar");

const notificationIcon = document.getElementById("notifcationIcon");
const appIcon = document.getElementById("appIcon");
const menuIcon = document.getElementById("menu");

const closeMenu = document.getElementById("closeMenu");

// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
    toggleVisibilityOnClick(notificationIcon, notificationTab);
    toggleVisibilityOnClick(appIcon, appTab);
    toggleVisibilityOnClick(menuIcon, menuBar);

    closeMenu.addEventListener("click", () => {
        menuBar.style.display = "none";
    });
});