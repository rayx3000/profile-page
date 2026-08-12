import Post from "../scripts/post.js";

export const postData = [
   new Post("post-6c42f6dd-3e8f-4b42-a109-d5686753ec99", "Hello po guys! sana supportahan mo ako! :)", "5h", "Public"),
   new Post("post-0e1f0714-8adc-4183-80df-1d7064079013", "Mahal na mahal ko kayo", "18h", "Public"),
   new Post("post-d0447bbe-65b9-4dc1-b0af-616ec95bb139", "Hi! kamusta na kayo?", "1d", "Public"),
];

export let currentPost = postData;

export function savePosts() {
   localStorage.setItem('post', JSON.stringify(currentPost));
}

export function loadPosts() {
   const postsJSON = localStorage.getItem('post');

   if (!postsJSON) {
      return postData;
   }
   const rawPosts = JSON.parse(postsJSON);

   currentPost = rawPosts.map(
      post => new Post(post.id, post.content, post.time, post.audience)
   );

   return currentPost;
}

export function deletePost(id) {
   const index = currentPost.findIndex(post => post.id === id);
   if (index !== -1) {
      currentPost.splice(index, 1);
   }

   savePosts();
}