# Advanced React E-Commerce Web App

## Overview

This project is an advanced React e-commerce web application built with **React**, **TypeScript**, **Redux Toolkit**, **React Query**, **React Router**, **Axios**, and **Bootstrap**. The application uses the **FakeStoreAPI** to simulate an online shopping experience, allowing users to browse products, filter by category, add items to a shopping cart, manage quantities, and complete a simulated checkout.

The project demonstrates modern React development practices including asynchronous data fetching, global state management, routing, persistent storage, reusable components, and responsive design.

---

## Features

### Product Catalog

- Fetches all products from the FakeStore API using React Query.
- Displays:
  - Product image
  - Product title
  - Category
  - Description
  - Rating
  - Price
- Handles broken product images by displaying a placeholder image.
- Responsive Bootstrap product grid.

### Dynamic Category Filtering

- Dynamically loads product categories from the FakeStore API.
- Allows users to filter products by category.
- Updates the product list without reloading the page.

### Shopping Cart

- Built using Redux Toolkit.
- Add products directly from the Home page.
- Remove products from the cart.
- Increase and decrease product quantities.
- Automatically removes products when quantity reaches zero.
- Calculates:
  - Total number of products
  - Total purchase price
- Cart badge in the navigation bar updates automatically.

### Session Storage

- Shopping cart persists using browser sessionStorage.
- Cart is restored after refreshing the browser.
- Session storage is cleared after checkout.

### Checkout

- Simulates an online checkout.
- Clears:
  - Redux cart state
  - Session Storage
- Displays a confirmation message after successful checkout.

### Responsive User Interface

- Bootstrap responsive layout
- Dark navigation bar
- Shopping cart badge
- Responsive product cards
- Order summary panel
- Mobile-friendly design

---

## Technologies Used

- React
- TypeScript
- React Router
- Redux Toolkit
- React Redux
- React Query (@tanstack/react-query)
- Axios
- Bootstrap 5
- Vite
- FakeStoreAPI

---

## Project Structure

```
src/
│
├── components/
│   ├── CategorySelect.tsx
│   ├── Navbar.tsx
│   ├── ProductCard.tsx
│   ├── ProductList.tsx
│   └── ShoppingCart.tsx
│
├── pages/
│   ├── Home.tsx
│   └── Cart.tsx
│
├── redux/
│   ├── cartSlice.ts
│   └── store.ts
│
├── services/
│   └── api.ts
│
├── types/
│   └── Product.ts
│
├── utils/
│   └── cartStorage.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

---

## Installation

Clone the repository.

```bash
git clone <repository-url>
```

Navigate into the project.

```bash
cd advanced-react-ecommerce
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

Open your browser and navigate to:

```
http://localhost:5173
```

---

## API Endpoints

### Get All Products

```
GET https://fakestoreapi.com/products
```

### Get Categories

```
GET https://fakestoreapi.com/products/categories
```

### Get Products by Category

```
GET https://fakestoreapi.com/products/category/{category}
```

---

## Redux Store

The application uses Redux Toolkit to manage the shopping cart.

Reducers include:

- addToCart
- removeFromCart
- updateQuantity
- clearCart

---

## Session Storage

The shopping cart is stored using:

```
sessionStorage
```

Helper functions are located in:

```
src/utils/cartStorage.ts
```

Functions include:

- getCart()
- saveCart()
- clearCartStorage()

---

## React Query

React Query is used for:

- Fetching products
- Fetching categories
- Fetching products by category
- Caching API responses
- Managing loading and error states

---

## Routing

The application uses React Router.

Routes include:

| Route | Description |
|--------|-------------|
| / | Home Page |
| /cart | Shopping Cart |

---

## Future Improvements

- Product search functionality
- Product sorting (price/rating)
- User authentication
- Wishlist feature
- Dark mode toggle
- Product details page
- Favorites
- Pagination
- Toast notifications
- Unit testing

---

## Learning Objectives Demonstrated

- React Functional Components
- React Hooks
- TypeScript Interfaces
- React Router
- Redux Toolkit
- React Query
- Axios
- State Management
- Browser Session Storage
- Component Composition
- Responsive Bootstrap Layouts
- API Integration
- Conditional Rendering

---