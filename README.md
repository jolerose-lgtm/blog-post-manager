# Blog Post Manager

## Project Description

Blog Post Manager is a JavaScript web application that allows users to view, create, update, and delete blog posts through an interactive interface.

The application communicates with the JSONPlaceholder REST API and demonstrates CRUD operations using the main HTTP methods: GET, POST, PUT, and DELETE.

Users can:
- View blog posts loaded from an API
- Click a post to view its comments
- Create new posts
- Edit existing posts
- Delete posts after confirmation

## Screenshot

![Blog Post Manager Screenshot](screenshot.png)

## Features

- Fetches the first 10 blog posts from an API
- Displays posts dynamically as cards
- Loads comments when a post is clicked
- Creates new blog posts using POST requests
- Updates posts using PUT requests
- Deletes posts using DELETE requests
- Shows loading messages during requests
- Displays friendly error messages when requests fail
- Responsive and user-friendly interface

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Fetch API
- JSONPlaceholder REST API

## Project Structure

```
blog-post-manager/
│── index.html
│── styles.css
│── README.md
│── screenshot.png
└── src/
    ├── api.js
    └── app.js
```

## How It Works

The project is divided into two main JavaScript files:

### api.js

Handles all communication with the JSONPlaceholder API.

Functions include:

- `getPosts()` - retrieves blog posts using GET
- `getComments()` - retrieves comments for a selected post
- `createPost(post)` - creates a new post using POST
- `updatePost(id, post)` - updates an existing post using PUT
- `deletePost(id)` - deletes a post using DELETE

### app.js

Handles the user interface and DOM manipulation.

It is responsible for:
- Creating post cards dynamically
- Handling form submissions
- Adding Edit and Delete buttons
- Displaying comments
- Updating and removing cards on the page

## HTTP Methods Used

### GET

GET is used to retrieve data from the API.

In this project:
- Posts are loaded when the application opens.
- Comments are loaded when a user clicks on a post.

### POST

POST is used to send new data to the API.

In this project:
- Users can create new blog posts through the form.

### PUT

PUT is used to update existing resources.

In this project:
- Users can edit the title and body of a post.

### DELETE

DELETE is used to remove resources.

In this project:
- Users can delete posts after confirming the action.

## API Used

This project uses the JSONPlaceholder API:

https://jsonplaceholder.typicode.com/posts

JSONPlaceholder is a practice API. It behaves like a real server, but changes are not permanently saved.

## How to Run the Project

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open `index.html` using Live Server.
5. The application will open in your browser.

## Learning Outcomes

Through this project, I learned how to:

- Work with REST APIs using Fetch API
- Use asynchronous JavaScript with async/await
- Use JavaScript modules with import/export
- Perform CRUD operations
- Manipulate the DOM dynamically
- Create elements using `document.createElement()`
- Handle events and form submissions
- Work with API responses and errors
- Organize code into separate files

## Author

Jole Britney Rose
