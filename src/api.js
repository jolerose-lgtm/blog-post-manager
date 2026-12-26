export async function getPosts() {

  
  const response = await
  fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");

  const posts = await
  response.json();

  return posts;
}

export async function createPost(post) {

  const response = await fetch( "https://jsonplaceholder.typicode.com/posts",{
   method: "POST",
   headers: {
   "Content-Type": "application/json"
   },
     body: JSON.stringify(post)
    } 

    );

    if (!response.ok) {
        throw new Error("Failed to create post");
    }

    return await response.json();
}

export async function updatePost(id, post) {

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`,{
    method: "PUT",
    headers: {"Content-Type": "application/json" },
   body: JSON.stringify(post)
  }
    );

    if (!response.ok) {
        throw new Error("Failed to update post");
    }

    return await response.json();
}

export async function deletePost(id) {

const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`,{
   method: "DELETE"
}
);

if (!response.ok) {
  throw new Error("Failed to delete post");
}

}

export async function getComments(postId) {

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}/comments`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch comments");
    }

    return await response.json();
}
