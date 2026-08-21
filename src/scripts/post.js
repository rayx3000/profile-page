import { toggleVisibilityOnClick } from "../scripts/toggle.js";
import { deletePost } from "../data/post-content.js";
import { formatTimeAgo } from "./formatTimeAgo.js";

export default class Post{
    constructor(id, content, time, audience){
        this.id = id;
        this.content = content
        this.time = time;
        this.audience = audience;
        this.likes = 0;
        this.comments = 0;
        this.shares = 0;
    }

    generateAudienceLogo(audience = this.audience) {
        switch (audience) {
            case "public":
                return "🌏";
            case "friends":
                return "🫂";
            case "custom":
                return "⚙️";
            case "only-me":
                return "🔒";
            default:
                return "🌐";
        }
    }

    toTitleCase(str) {
        return str
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/[-_]+/g, ' ')
            .trim()
            .split(/\s+/)
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');
    }

    createPostElement(){
        const tempDiv = document.createElement('div');
        const timeDisplay = formatTimeAgo(this.time);

        tempDiv.innerHTML = `<div class="post" id="${this.id}">
                    <div class="post-header">
                        <div class="post-options">
                            <button class="delete-post-btn">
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
                            <span id="time">${timeDisplay}</span>
                            <span id="audience">
                                <span>${this.generateAudienceLogo()}</span><span>${this.toTitleCase(this.audience)}</span>
                            </span>
                        </div>
                    </div>
                    <button class="post-options-btn"><span class="material-symbols-outlined">more_vert</span></button>
                </div>
                <div class="post-content">
                    ${this.content}
                </div>
                <div class="post-interactions">
                    <div id="react">
                        <span class="material-symbols-outlined">favorite</span>
                        <span>${this.likes}</span>
                    </div>
                    <div id="comment">
                        <span class="material-symbols-outlined">comment</span>
                        <span>${this.comments}</span>
                    </div>
                    <div id="share">
                        <span class="material-symbols-outlined">forward</span>
                        <span>${this.shares}</span>
                    </div>
                </div>
            </div>`

        const taskElement = tempDiv.firstElementChild;

        const postOptionBtn = taskElement.querySelector('.post-options-btn');
        const postOptions = taskElement.querySelector(".post-options")
        
        toggleVisibilityOnClick(postOptionBtn, postOptions);

        const deleteBtn = taskElement.querySelector('.delete-post-btn');
        deleteBtn.addEventListener('click', () => {
            deletePost(this.id);
            taskElement.remove();
        });

        const editBtn = taskElement.querySelector('.edit-post-btn');
        editBtn.addEventListener("click", () => {
            postOptions.classList.remove('show', 'active', 'visible');
            this.openEditDialog(taskElement);
        });

        return taskElement;
    }

    openEditDialog(taskElement) {
        const existingDialog = document.getElementById(`dialog-${this.id}`);
        if (existingDialog) {
            existingDialog.remove();
        }

        const dialogHTML = `<dialog class="edit-dialog" id="dialog-${this.id}">
                <form class="edit-post-form" method="dialog">
                    <div class="edit-dialog-header">
                        <h3>Edit Post</h3>
                        <span class="material-symbols-outlined close-btn" style="cursor:pointer;">close</span>
                    </div>
                    <div class="edit-post-box">
                        <div class="profile-audience">
                            <div>
                                <img src="assets/profile.png">
                            </div>
                            <div class="create-post-audience-tag">
                                <h4>Sofia Trixie</h4>
                                <div class="post-type-audience">
                                    <select class="edit-audience-select">
                                        <option value="public">🌏 Public</option>
                                        <option value="friends">🫂 Friends</option>
                                        <option value="custom">⚙️ Custom</option>
                                        <option value="only-me">🔒 Only Me</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div class="textbox-container">
                            <textarea class="edit-post-text" placeholder="What is in your mind?"></textarea>
                        </div>
                    </div>
                    <button class="dialog-edit-btn" type="submit">Save Changes</button>
                </form>
            </dialog>`;

        document.body.insertAdjacentHTML('beforeend', dialogHTML);

        const dialog = document.getElementById(`dialog-${this.id}`);
        const closeBtn = dialog.querySelector('.close-btn');
        const form = dialog.querySelector('form');
        const textarea = dialog.querySelector('.edit-post-text');
        const select = dialog.querySelector('.edit-audience-select');

        textarea.value = this.content;
        select.value = this.audience;

        closeBtn.addEventListener('click', () => dialog.close());

        form.addEventListener('submit', () => {
            this.content = textarea.value;
            this.audience = select.value;

            if (taskElement) {
                const contentEl = taskElement.querySelector('.post-content');
                const audienceEl = taskElement.querySelector('#audience');

                if (contentEl) contentEl.textContent = this.content;
                if (audienceEl) {
                    audienceEl.innerHTML = `<span>${this.generateAudienceLogo()}</span><span>${this.toTitleCase(this.audience)}</span>`;
                }
            }
        });

        dialog.addEventListener('close', () => dialog.remove());
        dialog.showModal();
    }
}