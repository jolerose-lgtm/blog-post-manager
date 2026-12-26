import { getPosts, createPost } from "./api.js";

async function loadPosts() {
  const posts = await getPosts();

  posts.forEach(function(post) {
    const postsContainer = document.querySelector("#posts");

  const card = document.createElement("div");
  card.className = "card";

  const title = document.createElement("h2")

  const body = document.createElement("p")

  title.textContent = post.title;
  body.textContent = post.body;

  card.appendChild(title)
  card.appendChild(body)

  
  postsContainer.appendChild(card);
  
});

  console.log(posts)

}

loadPosts();

const form = document.querySelector("#post-form");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const titleInput = document.querySelector("#title");
  const bodyInput = document.querySelector("#body"); 
   const postsContainer = document.querySelector("#posts");

  const title = titleInput.value;
  const body = bodyInput.value;

  const newPost = await createPost({
    title,
    body
});

console.log(newPost);

  const card = document.createElement("div");
  card.className = "card";

  const heading = document.createElement("h2");
  heading.textContent = title;
  card.appendChild(heading);

  const paragraph = document.createElement("p");
  paragraph.textContent = body;
  card.appendChild(paragraph);

  postsContainer.prepend(card);

  titleInput.value = "";
  bodyInput.value = "";

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", function() {
    card.remove();

  });
  card.appendChild(deleteButton);

   const editButton = document.createElement("button");
  editButton.textContent = "Edit";
  editButton.addEventListener("click", function() {
    titleInput.value = heading.textContent;
    bodyInput.value = paragraph.textContent;
    card.remove();

});

card.appendChild(editButton);

});