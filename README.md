# Uni Blog

A full-stack university blog platform built for educational purposes. Users can register, create profiles, write blog posts, comment, like, and organize content by majors, degrees, years, and tags.

## Showcase

> [!NOTE]
> A demonstration video will be uploaded here once the project is committed and pushed to GitHub.

<!-- 
  📹 SHOWCASE VIDEO
  =================
  Once you have pushed this project to GitHub, upload a showcase/demo video 
  and add the link or embed it below. Replace the placeholder text with your 
  video link or markdown embed (e.g. [Watch the demo](your-video-url)).
-->

**Video coming soon.**

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Models](#database-models)
- [API Endpoints](#api-endpoints)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Usage](#usage)
- [License](#license)

---

## Overview

Uni Blog is a web application for managing and publishing blog posts in a university context. It provides a complete role-based platform where users can:

- Register and log in with JWT-based authentication
- Build a profile linked to their major, degree, and academic year
- Write, edit, and delete rich-text blog posts
- Attach tags to organize and search content
- Comment on and like posts
- Filter, sort, and search blogs by name, date, and tags

## Features

- **User authentication** — Register, login, and JWT token verification
- **User roles** — Admin, manager, and standard user permissions
- **Profiles** — Each user has a profile with their major, degree, and academic year
- **Blog management** — Create, read, update, and delete posts with rich text editing (TinyMCE)
- **Tagging system** — Assign multiple tags to a blog and filter by them
- **Comments** — Comment on blog posts with profile attribution
- **Likes** — Like and unlike blog posts, with per-user state tracking
- **Search & filtering** — Search blogs by title, date range, and tags
- **Image hosting** — Firebase Storage for profile pictures and blog images
- **Responsive UI** — Built with React, Tailwind CSS, and DaisyUI

## Tech Stack

| Layer      | Technology                                    |
|------------|-----------------------------------------------|
| Frontend   | React 18, Vite, React Router 6, Axios          |
| Styling    | Tailwind CSS, DaisyUI, Font Awesome            |
| Backend    | Node.js, Express.js                           |
| Database   | MySQL (via Sequelize ORM)                     |
| Auth       | JSON Web Tokens (JWT), Bcrypt, Cookie Parser   |
| Rich Text  | TinyMCE React                                 |
| File Hosting | Firebase Storage                            |
| Misc       | DOM Purify, Lodash, LocalForage, Match Sorter |

## Project Structure

```
uni_blog/
├── api/                        # Backend (Express + Sequelize)
│   ├── controllers/            # Route handlers
│   ├── models/                 # Sequelize data models & associations
│   ├── routes/                 # Express route definitions
│   ├── util/                   # DB config & JWT verification
│   └── index.js                # Server entry point
│
└── client/                     # Frontend (React + Vite)
    ├── src/
    │   ├── auth/               # Register, Login, Create Profile pages
    │   ├── components/         # Reusable UI components (navbar, footer, etc.)
    │   ├── context/            # Auth context provider
    │   ├── pages/              # Feature pages (blog, degree, major, tags, year)
    │   ├── profile/            # Profile pages & admin manager
    │   └── utility/            # Settings & utility components
    ├── firebase/               # Firebase setup & storage helpers
    ├── Config/                 # App config (date config)
    ├── public/                 # Static assets
    └── package.json
```

## Database Models

The database is managed with Sequelize and contains the following tables:

| Model      | Description                                           |
|------------|-------------------------------------------------------|
| `User`     | Authentication record (username, email, password, roles) |
| `Profile`  | User profile (full name, picture, major, degree, year) |
| `Blog`     | Blog posts (title, description, rich text content, image) |
| `Tag`      | Tags used to categorize blogs                         |
| `Comment`  | Comments on blog posts                                |
| `Like`     | Likes on blog posts (composite key via blog + profile)|
| `Major`    | Academic majors                                       |
| `Degree`   | Academic degrees                                      |
| `Year`     | Academic years                                        |

**Relationships:**
- `User` has one `Profile`
- `Profile` belongs to `User`, `Major`, `Degree`, and `Year`
- `Profile` has many `Blog`, `Comment`, and `Like` records
- `Blog` belongs to `Profile`, has many `Comment` and `Like`, and belongs to many `Tag` (through `BlogsTags`)

## API Endpoints

All protected routes require an `Authorization: Bearer <token>` header (JWT).

### Users (`/users`)
| Method | Endpoint                 | Description           |
|--------|--------------------------|-----------------------|
| POST   | `/users/auth/create/`    | Register a new user   |
| POST   | `/users/auth/login`      | Log in                |
| GET    | `/users/auth/logout`     | Log out               |
| GET    | `/users/auth/findClientUser` | Get current user (protected) |

### Blogs (`/blogs`)
| Method | Endpoint                     | Description                 |
|--------|------------------------------|-----------------------------|
| POST   | `/blogs/create`              | Create a blog               |
| GET    | `/blogs/all`                 | List all blogs              |
| GET    | `/blogs/blog/:id`            | Get a single blog           |
| PUT    | `/blogs/blog/update/:id`     | Update a blog               |
| DELETE | `/blogs/blog/delete/:id`     | Delete a blog               |
| POST   | `/blogs/experiment`          | Search blogs (name/date/tags) |
| POST   | `/blogs/blog/:id/add_tags`   | Add/remove tags on a blog   |
| GET    | `/blogs/blog/:id/add_tags`   | Get tags for a blog         |

### Comments (`/blogs`)
| Method | Endpoint                                 | Description            |
|--------|------------------------------------------|------------------------|
| POST   | `/blogs/blog/:id/comments/create`        | Create a comment       |
| GET    | `/blogs/all`                             | List all comments      |
| GET    | `/blogs/blog/:id/comments`               | Get comments for a blog |
| PUT    | `/blogs/blog/comments/update/:id`        | Update a comment       |
| DELETE | `/blogs/blog/comments/delete/:id`        | Delete a comment       |

### Likes (`/likes`)
| Method | Endpoint                  | Description      |
|--------|---------------------------|------------------|
| GET    | `/likes/like/:id`         | Get like state   |
| POST   | `/likes/like/:id/create`  | Like/unlike a blog |

### Majors (`/majors`)
| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| GET    | `/majors/all`             | List all majors      |
| GET    | `/majors/major/:id`       | Get a single major   |
| POST   | `/majors/create`          | Create a major       |
| PUT    | `/majors/major/update/:id`| Update a major       |
| DELETE | `/majors/major/delete/:id`| Delete a major       |

### Degrees (`/degrees`)
| Method | Endpoint                    | Description           |
|--------|-----------------------------|-----------------------|
| GET    | `/degrees/all`              | List all degrees      |
| GET    | `/degrees/degree/:id`       | Get a single degree   |
| POST   | `/degrees/create`           | Create a degree       |
| PUT    | `/degrees/degree/update/:id`| Update a degree       |
| DELETE | `/degrees/degree/delete/:id`| Delete a degree       |

### Years (`/years`)
| Method | Endpoint                  | Description         |
|--------|---------------------------|---------------------|
| GET    | `/years/all`              | List all years      |
| GET    | `/years/year/:id`         | Get a single year   |
| POST   | `/years/create`           | Create a year       |
| PUT    | `/years/year/update/:id`  | Update a year       |
| DELETE | `/years/year/delete/:id`  | Delete a year       |

### Tags (`/tags`)
| Method | Endpoint                   | Description            |
|--------|----------------------------|------------------------|
| GET    | `/tags/all`                | List all tags          |
| GET    | `/tags/tag/:id`            | Get a single tag       |
| POST   | `/tags/create`             | Create a tag           |
| PUT    | `/tags/tag/update/:id`     | Update a tag           |
| DELETE | `/tags/tag/delete/:id`     | Delete a tag           |
| GET    | `/tags/homepage/tags`      | Homepage blog tags     |

### Profiles (`/profiles`)
| Method | Endpoint                          | Description           |
|--------|-----------------------------------|-----------------------|
| POST   | `/profiles/create`                | Create a profile      |
| GET    | `/profiles/all`                   | List all profiles     |
| GET    | `/profiles/profile/:id`           | Get profile by id     |
| GET    | `/profiles/profile/v2/myprofile`  | Get own profile       |
| PUT    | `/profiles/profile/update/`       | Update own profile    |
| DELETE | `/profiles/profile/delete/:id`    | Delete a profile      |

### Other
| Method | Endpoint       | Description                       |
|--------|----------------|-----------------------------------|
| GET    | `/homepage`    | Homepage blogs by category (public) |
| GET    | `/protected`   | Sets a cookie (test endpoint)     |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or later recommended)
- [MySQL](https://www.mysql.com/) server
- npm (included with Node.js)

### Backend Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Mohmmad-ow/uni_blog.git
   cd uni_blog
   ```

2. **Install backend dependencies:**

   ```bash
   cd api
   npm install
   ```

3. **Configure the database:**

   Update the database credentials in `api/util/db.config.js`:

   ```js
   export const HOST = "localhost";
   export const USER = "root";
   export const PASSWORD = "your-mysql-password";
   export const DB = "uni_blog";
   export const dialect = "mysql";
   ```

   Create a database named `uni_blog` in your MySQL server if it does not exist.

4. **Set the environment variables:**

   Create a `.env` file in the `api/` directory with your JWT secret:

   ```
   SECRET_KEY=your-secret-key-here
   ```

5. **Run the backend server:**

   ```bash
   npm run dev
   ```

   The API server will start at `http://localhost:3000`.

### Frontend Setup

1. **Install frontend dependencies:**

   ```bash
   cd ../client
   npm install
   ```

2. **Configure Firebase (optional):**

   Update the Firebase configuration in `client/firebase/firebaseSetup.js` with your own Firebase project credentials if you want to use Firebase Storage for image uploads.

3. **Run the frontend development server:**

   ```bash
   npm run dev
   ```

   The React app will be available at `http://localhost:5173`.

## Usage

1. Open `http://localhost:5173` in your browser.
2. Register a new account or log in with an existing one.
3. Create your profile, selecting your major, degree, and academic year.
4. Start writing blog posts, add tags, and share your content.
5. Browse, search, comment on, and like other users' posts.

## License

This project is licensed under the terms of the repository license.