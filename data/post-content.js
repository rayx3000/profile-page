import Post from "../scripts/post.js";

export const postData = [
    /*
    {
        content: "Hello po guys! sana supportahan mo ako! :)",
        likes: 9,
        comments: 9,
        shares: 3,
        time: "5h",
        audience: "Public",
        audience_logo: "🌏"
    },
    {
        content: "Mahal na mahal ko kayo",
        likes: 5,
        comments: 3,
        shares: 3,
        time: "18h",
        audience: "Public",
        audience_logo: "🌏"
    },
    {
        content: "Hi! kamusta na kayo?",
        likes: 2,
        comments: 2,
        shares: 1,
        time: "1d",
        audience: "Public",
        audience_logo: "🌏"
    }*/
   new Post("post-6c42f6dd-3e8f-4b42-a109-d5686753ec99", "Hello po guys! sana supportahan mo ako! :)", "5h", "Public"),
   new Post("post-0e1f0714-8adc-4183-80df-1d7064079013", "Mahal na mahal ko kayo", "18h", "Public"),
   new Post("post-d0447bbe-65b9-4dc1-b0af-616ec95bb139","Hi! kamusta na kayo?", "1d", "Public" )
];

