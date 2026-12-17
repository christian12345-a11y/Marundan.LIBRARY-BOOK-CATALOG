
# Library Book Catalog

A simple web-based Library Book Catalog that allows users to explore and view available books, authors, genres, and book availability.

## Technologies Used

- React
- TypeScript
- Vite
- Node.js
- Express.js

## Project Structure

LIBRARY-BOOK-CATALOG/
│
├── client/          # React Frontend
│
├── server/          # Express Backend
│
├── .gitignore
└── README.md

## Requirements

- Node.js
- npm
- Git

## Installation

### 1. Clone the Repository

git clone https://github.com/christian12345-a11y/Marundan.LIBRARY-BOOK-CATALOG.git

### 2. Open the Project Folder

cd LIBRARY-BOOK-CATALOG

### 3. Install Frontend Dependencies

cd client
npm install

### 4. Install Backend Dependencies

Open another terminal:

cd server
npm install

## Running the Project

### Start the Backend

cd server
npm run dev

### Start the Frontend

Open another terminal:

cd client
npm run dev

## Local Development URLs

Frontend:
http://localhost:5173

Backend:
http://localhost:5000

## Features

- Display book collection
- View book titles
- View book authors
- View book genres
- Check book availability
- Fetch book data through an API

## API Testing (Postman or cURL)

| Method | Endpoint                              | Expected Status | Expected Result       |
|--------|---------------------------------------|-----------------|-----------------------|
| GET    | `http://localhost:5000/api/books`     | 200 OK          | Display all books     |
| GET    | `http://localhost:5000/api/books/1`   | 200 OK          | Display book with ID 1|
| GET    | `http://localhost:5000/api/books/2`   | 200 OK          | Display book with ID 2|
| GET    | `http://localhost:5000/api/books/99`  | 404 Not Found   | Book does not exist   |
| GET    | `http://localhost:5000/api/books/abc` | 400 Bad Request | Invalid book ID       |
| GET    | `http://localhost:5000/api/books/0`   | 400 Bad Request | Invalid book ID       |

# Marundan.LIBRARY-BOOK-CATALOG
