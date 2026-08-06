import { toggleVisibilityOnClick } from "./toggle.js";
import { postData } from "../data/post-content.js";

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

let postContent = "";

postData.map((post) => {

postContent += `<div class="post">
                    <div class="post-header">
                        <div class="post-options">
                            <button class="archive-post-btn">
                                <span class="material-symbols-outlined">delete</span>
                                <span>Delete</span>
                            </button>
                            <button class="edit-post-btn">
                                <span class="material-symbols-outlined">edit</span>
                                <span>Edit</span>
                            </button>
                        </div>
                    <div class="post-owner">
                        <img src="assets/profile.png" id="owner-profile-pic">
                        <div class="owner-details">
                            <span id="post-owner-name">Sofia Trixie</span>
                            <span id="time">${post.time}</span>
                            <span id="audience">
                                <span>${post.audience_logo}</span><span>${post.audience}</span>
                            </span>
                        </div>
                    </div>
                    <button class="post-options-btn"><span class="material-symbols-outlined">more_vert</span></button>
                </div>
                <div class="post-content">
                    ${post.content}
                </div>
                <div class="post-interactions">
                    <div id="react">
                        <span class="material-symbols-outlined">favorite</span>
                        <span>${post.likes}</span>
                    </div>
                    <div id="comment">
                        <span class="material-symbols-outlined">comment</span>
                        <span>${post.comments}</span>
                    </div>
                    <div id="share">
                        <span class="material-symbols-outlined">forward</span>
                        <span>${post.shares}</span>
                    </div>
                </div>
            </div>`;

});

document.querySelector(".post-container").innerHTML = postContent;