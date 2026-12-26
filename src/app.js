import { getPosts, createPost, updatePost, deletePost } from "./api.js";

const status = document.querySelector("#status");

async function loadPosts() {

  try {
  status.textContent = "Loading posts...";

  const posts = await getPosts();
  status.textContent = "";

  posts.forEach(function(post) {
    const postsContainer = document.querySelector("#posts");

  const card = document.createElement("div");
  card.className = "card";
  card.dataset.id = post.id;

  const title = document.createElement("h2")

  const body = document.createElement("p")

  title.textContent = post.title;
  body.textContent = post.body;

  card.appendChild(title)
  card.appendChild(body)

  const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";

deleteButton.addEventListener("click", async function() {

  await deletePost(card.dataset.id);

  card.remove();

});


const editButton = document.createElement("button");
editButton.textContent = "Edit";

editButton.addEventListener("click", async function() {

  const updatedTitle = prompt("Enter new title:", title.textContent);
  const updatedBody = prompt("Enter new body:", body.textContent);

  if (updatedTitle && updatedBody) {

    try {

      await updatePost(card.dataset.id, {
        title: updatedTitle,
        body: updatedBody
      });

      title.textContent = updatedTitle;
      body.textContent = updatedBody;

    } catch(error) {
      console.error(error);
      alert("Could not update post");
    }

  }

});


card.appendChild(editButton);
card.appendChild(deleteButton);
  postsContainer.appendChild(card);
  
});

  console.log(posts)

} catch (error) {
  status.textContent = "Error loading posts.";
  console.error(error);
}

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
  card.dataset.id = null;
  card.dataset.isNew = "true";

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

  deleteButton.addEventListener("click", async function() {

  if (card.dataset.isNew === "true") {
    card.remove();
} else {
    await deletePost(card.dataset.id);
    card.remove();
}
});

  card.appendChild(deleteButton);

   const editButton = document.createElement("button");
  editButton.textContent = "Edit";

 editButton.addEventListener("click", async function() {

  const updatedTitle = prompt("Enter new title:", heading.textContent);
  const updatedBody = prompt("Enter new body:", paragraph.textContent);

  if (updatedTitle && updatedBody) {

if (card.dataset.isNew === "true") {

  heading.textContent = updatedTitle;
  paragraph.textContent = updatedBody;

} else {

  await updatePost(card.dataset.id, {
    title: updatedTitle,
    body: updatedBody
  });

  heading.textContent = updatedTitle;
  paragraph.textContent = updatedBody;

}

 heading.textContent = updatedTitle;
paragraph.textContent = updatedBody;

}

});

card.appendChild(editButton);

});