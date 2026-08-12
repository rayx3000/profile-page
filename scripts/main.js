import { toggleVisibilityOnClick } from "./toggle.js";
import { currentPost } from "../data/post-content.js";
import Post from "./post.js";

const moreButton = document.getElementById("more-button");
const moreOptions = document.querySelector(".more-options");
const postBar = document.getElementById("post-bar");
const postDialog = document.querySelector(".post-dialog");
const closeDialog = document.getElementById("close-dialog")
const postContainer = document.querySelector(".post-container");

const postButton = document.getElementById("post");
const audience = document.getElementById("audience");
const postText = document.getElementById("post-text");

document.addEventListener("DOMContentLoaded", () => {
    toggleVisibilityOnClick(moreButton, moreOptions);
});

postBar?.addEventListener("click", () => postDialog.showModal());
closeDialog?.addEventListener("click", () => postDialog.close());

function renderPost(){
    postContainer.innerHTML = ""; 

    currentPost.forEach((post) => {
        const postElement = post.createPostElement();
        postContainer.appendChild(postElement);
    });
}

renderPost();

postButton.addEventListener("click", (e) => {
    e.preventDefault(); 

    const audienceValue = audience?.value; 
    const audienceText = audience?.options[audience.selectedIndex]?.text; 

    //console.log("Selected Value:", audienceValue);
    //console.log("Selected Text:", audienceText);
    //console.log("Post Text:", postText?.value);
    //console.log(postText.value);

    currentPost.unshift(new Post(crypto.randomUUID(), postText.value, "1min", audienceValue));
    console.log(currentPost);

    currentPost.forEach((post) => {
        const postElement = post.createPostElement();
        postContainer.appendChild(postElement);
    });

    renderPost();

    postDialog?.close();
    if (postText) postText.value = "";
})