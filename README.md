# Instagram Clone 📸

A full-stack Instagram-like web application built with **React.js** and **SQL**, featuring user authentication, posts, a follow/unfollow system, and dark/light mode toggle.

## Features

- 🔐 User Authentication (Sign Up / Login / Logout)
- 🖼️ Create, view, and delete posts with captions
- ❤️ Like and comment on posts
- 👥 Follow / Unfollow users
- 🌙 Dark / Light mode toggle
- 📱 Responsive design for all screen sizes

## Tech Stack

| Layer    | Technology          |
|----------|---------------------|
| Frontend | React.js, CSS3      |
| Routing  | React Router DOM    |
| State    | React Context API   |
| Database | SQL (MySQL)         |
| Auth     | JWT / LocalStorage  |

## Project Structure

```
instagram-clone/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── PostCard.jsx
│   │   └── UserCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Profile.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── database/
│   └── schema.sql
└── package.json
```

## Getting Started

### Prerequisites
- Node.js (v16 or above)
- MySQL Server

### Installation

```bash
# Clone the repository
git clone https://github.com/Goverdhan13/instagram-clone.git
cd instagram-clone

# Install dependencies
npm install

# Set up the database
# Import schema.sql into your MySQL server
mysql -u root -p < database/schema.sql

# Start the development server
npm start
```

The app will run at `http://localhost:3000`

## Database Schema

See `database/schema.sql` for the full schema including:
- `users` table
- `posts` table
- `likes` table
- `comments` table
- `follows` table

## Screenshots

> Dark mode and light mode supported across all pages.

## Author

**Goverdhan S**  
GitHub: [@Goverdhan13](https://github.com/Goverdhan13)
