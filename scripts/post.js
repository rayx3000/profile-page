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

        return taskElement;
    }
}