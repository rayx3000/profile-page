// src/scripts/main.js
import { toggleVisibilityOnClick } from "./toggle.js";
import { currentPost, loadPosts, savePosts } from "../data/post-content.js";
import Post from "./post.js";

document.addEventListener("DOMContentLoaded", () => {
    const moreButton = document.getElementById("more-button");
    const moreOptions = document.querySelector(".more-options");
    const postBar = document.getElementById("post-bar");
    const postDialog = document.querySelector(".post-dialog");
    const closeDialog = document.getElementById("close-dialog");
    const postContainer = document.querySelector(".post-container");

    const postButton = document.getElementById("post");
    const audience = document.getElementById("audience");
    const postText = document.getElementById("post-text");

    const imageHighlights = document.querySelectorAll('.img-highlights');
    const lightbox = document.querySelector('.lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const closeMediaBtn = document.getElementById('close-media-btn');

    if (moreButton && moreOptions) {
        toggleVisibilityOnClick(moreButton, moreOptions);
    }

    postBar?.addEventListener("click", () => postDialog?.showModal());
    closeDialog?.addEventListener("click", () => postDialog?.close());

    function renderPost() {
        if (!postContainer) return;
        postContainer.innerHTML = ""; 

        currentPost.forEach((post) => {
            const postElement = post.createPostElement();
            postContainer.appendChild(postElement);
        });
    }

    loadPosts();
    renderPost();

    setInterval(() => {
        renderPost();
    }, 10000);

    postButton?.addEventListener("click", (e) => {
        e.preventDefault(); 
        if (!postText?.value.trim()) return; 

        const audienceValue = audience?.value || "Public"; 
        const now = new Date().toISOString();

        currentPost.unshift(
            new Post(`post-${crypto.randomUUID()}`, postText.value, now, audienceValue)
        );

        savePosts();
        renderPost();

        postDialog?.close();
        if (postText) postText.value = "";
    });

    imageHighlights.forEach((item) => {
        item.addEventListener('click', () => {
            if (lightbox) lightbox.style.display = 'flex';
            if (lightboxImage) lightboxImage.src = item.src.replace('-thumbnail', '');
        });
    });

    closeMediaBtn?.addEventListener('click', () => {
        if (lightbox) lightbox.style.display = 'none';
    });

    lightbox?.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });
});