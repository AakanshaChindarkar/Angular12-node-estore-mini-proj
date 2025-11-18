# Product Dashboard README

## Project Overview

This project is a Product Dashboard application with separate **Admin** and **User** dashboards. It allows managing products and categories with CRUD operations, filtering, server-side pagination, sorting, and search functionalities.

## Features

### Admin Dashboard

- **Category Management:**

  - Add, Edit, Delete Categories.
  - Bulk upload categories via file.

- **Product Management:**

  - Add, Edit, Delete Products.
  - Assign products to categories.
  - Bulk upload products via file.

- **Download:**

  - Download all products or filtered products as Excel files.

- **Filter & Search:**

  - Filter products by category.
  - Search by product name and category name.

- **Pagination & Sorting:**

  - Server-side pagination.
  - Sort products by price (ascending/descending).

### User Dashboard

- **View Products and Categories:**

  - View all categories.
  - Filter products by selected category.
  - Only view access, no CRUD.

### API Endpoints

- `GET /categories` - Fetch all categories.
- `POST /categories` - Create a category.
- `PUT /categories/:id` - Update category.
- `DELETE /categories/:id` - Delete category.
- `GET /products` - Fetch all products with pagination, sorting, and search.
- `POST /products` - Create a product.
- `PUT /products/:id` - Update product.
- `DELETE /products/:id` - Delete product.
- `POST /upload/category` - Bulk upload categories.
- `POST /upload/product` - Bulk upload products.

### Authentication

- Login functionality with role-based access.
- Admin role can access all dashboards.
- User role can access only the user dashboard.

## Technologies Used

- **Frontend:** Angular 15, Bootstrap 5, Reactive Forms, RXJS.
- **Backend:** Node.js, Express.js, MySQL/PostgreSQL.
- **Others:** File upload handling, XLSX, FileSaver.js.

## Setup Instructions

1. **Clone the repository:**

```bash
git clone <repo-url>
cd <repo-folder>
```

2. **Install dependencies:**

```bash
npm install
```

3. **Configure backend API URL:**

- Update `environment.ts` to point to your API server.

4. **Run the Angular app:**

```bash
ng serve
```

- Open your browser at `http://localhost:4200`

## Notes

- Ensure the backend API supports pagination, sorting, and search as expected.
- User dashboard is view-only; CRUD operations are restricted to admin.
