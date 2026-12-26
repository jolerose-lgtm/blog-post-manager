export async function getPosts() {

  export async function createPost(post) {

    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(post)
    });

    if (!response.ok) {
        throw new Error("Failed to create post");
    }

    return await response.json();
}
  const response = await
  fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");

  const posts = await
  response.json();

  return posts;
}