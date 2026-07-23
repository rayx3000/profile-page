import { toggleVisibilityOnClick } from "./toggle.js";

const moreButton = document.getElementById("more-button");
const moreOptions = document.querySelector(".more-options");
const postBar = document.getElementById("post-bar");
const postDialog = document.querySelector(".post-dialog");
const closeDialog = document.getElementById("close-dialog")

document.addEventListener("DOMContentLoaded", () => {
    toggleVisibilityOnClick(moreButton, moreOptions);
});

postBar.addEventListener("click", () => postDialog.showModal());
closeDialog.addEventListener("click", () => postDialog.close());