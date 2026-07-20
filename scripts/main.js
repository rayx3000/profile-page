import { toggleVisibilityOnClick } from "./toggle.js";

const moreButton = document.getElementById("more-button");
const moreOptions = document.querySelector(".more-options");

document.addEventListener("DOMContentLoaded", () => {
    toggleVisibilityOnClick(moreButton, moreOptions);
});