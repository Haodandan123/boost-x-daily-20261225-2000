import posts from "./POSTS.json" with { type: "json" }; console.log(posts.handle, posts.posts.map((p) => p.url));
