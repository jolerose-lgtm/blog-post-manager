# Blog Post Manager

## Project Description

Blog Post Manager is a JavaScript web application that allows users to view, create, update, and delete blog posts through an interactive user interface.

The application uses the JSONPlaceholder API to demonstrate CRUD operations (Create, Read, Update, Delete) while practicing JavaScript modules, asynchronous programming, API requests, and DOM manipulation.

## Features

- Fetch and display blog posts from an API
- Display posts dynamically as cards
- Create new blog posts using a form
- Edit existing blog posts
- Delete blog posts
- Loading message while fetching data
- Error handling for failed API requests
- Interactive user interface

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Fetch API
- JSONPlaceholder API

## Project Structure
blog-post-manager/
│── index.html
│── styles.css
│── README.md
└── src/
├── api.js
└── app.js


## How It Works

The project separates API logic and user interface logic:

- `api.js` handles communication with the JSONPlaceholder API:
  - Fetching posts (GET)
  - Creating posts (POST)
  - Updating posts (PUT)
  - Deleting posts (DELETE)

- `app.js` handles:
  - DOM manipulation
  - Rendering posts
  - Form submissions
  - Button interactions
  - User interface updates

## How to Run the Project

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open `index.html` using Live Server.
5. The application will run in your browser.

## API Used

This project uses the JSONPlaceholder REST API:

https://jsonplaceholder.typicode.com/posts

## Learning Outcomes

Through this project, I learned how to:

- Work with REST APIs using Fetch API
- Use asynchronous JavaScript with async/await
- Create and use JavaScript modules with import/export
- Perform CRUD operations
- Manipulate the DOM dynamically
- Handle form submissions
- Add event listeners
- Manage application state
- Implement error handling with try/catch

## Author

Jole Britney Rose
