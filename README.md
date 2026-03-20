# 📦 ItemHub — Paginated REST API & React Demo

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)

ItemHub is a professional full-stack application demonstrating robust pagination, real-time search, sorting, and filtering capabilities without requiring a database connection (uses in-memory mock data).

## ✨ Features

- **Efficient Pagination**: Data is sorted and filtered on the server before applying limit and offset slicing.
- **Robust Searching**: Real-time 300ms debounced search logic limits API spam.
- **Advanced Filtering**: Combine category, multi-column sorting (Asc/Desc), and search concurrently.
- **Responsive UI**: Glassmorphism controls, smooth loading skeletons, scroll-to-top buttons, and graceful error handling. 
- **Graceful Loading Transitions**: Previous data is retained at 50% opacity while the new payload is fetched.

## 🚀 Setup Instructions

1. **Install Backend Dependencies & Run**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   *Server starts at http://localhost:5000*

2. **Install Frontend Dependencies & Run**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   *Frontend starts and proxies `/api` to the backend.*

## 📚 API Documentation

| Endpoint | Method | Query Params | Description |
|---|---|---|---|
| `/api/categories` | `GET` | *None* | Returns a unique array of available categories. |
| `/api/items` | `GET` | `page` (num) <br/> `limit` (num) <br/> `search` (str) <br/> `category` (str) <br/> `sortBy` (str) <br/> `order` (asc/desc) | Returns paginated items matching filters, alongside total item counts and pagination bounds. |

## 🏗 System Architecture

```text
    +-------------------+           +-----------------------+
    |   React Client    |           |   Express Backend     |
    |  (Vite+Tailwind)  |   HTTP    |   (Node.js + REST)    |
    |                   | <=======> |                       |
    |  - useItems Hook  |   JSON    |  - Request Logger     |
    |  - Debounced Input|           |  - items.js Router    |
    |  - AbortController|           |  - mockData.js Array  |
    +-------------------+           +-----------------------+
```

## 📸 Screenshots

*(Placeholder for screenshots of the application)*
