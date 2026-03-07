# Products CRUD API Documentation

## Overview
This is a REST API for managing products with MongoDB integration. The API provides complete CRUD operations for products.

## Base URL
```
http://localhost:3000/api/v1/products
```

## Endpoints

### 1. Get All Products
**Request:**
```
GET /api/v1/products
```

**Response:** 
```json
[
  {
    "_id": "69ab9801ebdf72890f56b2be",
    "title": "iPhone 15 Pro",
    "slug": "iPhone-15-Pro",
    "price": 899,
    "description": "Updated iPhone 15 Pro with latest features",
    "images": ["https://i.imgur.com/cHddUCu.jpeg"],
    "isDeleted": false,
    "category": {...},
    "createdAt": "2026-03-07T03:14:09.428Z",
    "updatedAt": "2026-03-07T03:14:23.056Z"
  }
]
```

### 2. Get Product by ID
**Request:**
```
GET /api/v1/products/:id
```

**Example:**
```
GET /api/v1/products/69ab9801ebdf72890f56b2be
```

**Response:**
```json
{
  "_id": "69ab9801ebdf72890f56b2be",
  "title": "iPhone 15 Pro",
  "slug": "iPhone-15-Pro",
  "price": 899,
  "description": "Updated iPhone 15 Pro with latest features",
  "images": ["https://i.imgur.com/cHddUCu.jpeg"],
  "isDeleted": false,
  "category": {...},
  "createdAt": "2026-03-07T03:14:09.428Z",
  "updatedAt": "2026-03-07T03:14:23.056Z"
}
```

### 3. Create Product
**Request:**
```
POST /api/v1/products
Content-Type: application/json

{
  "title": "iPhone 15 Pro",
  "price": 999,
  "category": "69ab97f9ebdf72890f56b2bc",
  "description": "Latest Apple iPhone with advanced features",
  "images": ["https://i.imgur.com/cHddUCu.jpeg"]
}
```

**Response:** `201 Created`
```json
{
  "title": "iPhone 15 Pro",
  "slug": "iPhone-15-Pro",
  "price": 999,
  "description": "Latest Apple iPhone with advanced features",
  "images": ["https://i.imgur.com/cHddUCu.jpeg"],
  "isDeleted": false,
  "category": {...},
  "_id": "69ab9801ebdf72890f56b2be",
  "createdAt": "2026-03-07T03:14:09.428Z",
  "updatedAt": "2026-03-07T03:14:09.428Z"
}
```

### 4. Update Product
**Request:**
```
PUT /api/v1/products/:id
Content-Type: application/json

{
  "price": 899,
  "description": "Updated iPhone 15 Pro with latest features"
}
```

**Response:**
```json
{
  "_id": "69ab9801ebdf72890f56b2be",
  "title": "iPhone 15 Pro",
  "slug": "iPhone-15-Pro",
  "price": 899,
  "description": "Updated iPhone 15 Pro with latest features",
  "images": ["https://i.imgur.com/cHddUCu.jpeg"],
  "isDeleted": false,
  "category": {...},
  "createdAt": "2026-03-07T03:14:09.428Z",
  "updatedAt": "2026-03-07T03:14:23.056Z"
}
```

### 5. Delete Product (Soft Delete)
**Request:**
```
DELETE /api/v1/products/:id
```

**Response:**
```json
{
  "_id": "69ab9801ebdf72890f56b2be",
  "title": "iPhone 15 Pro",
  "slug": "iPhone-15-Pro",
  "price": 899,
  "description": "Updated iPhone 15 Pro with latest features",
  "images": ["https://i.imgur.com/cHddUCu.jpeg"],
  "isDeleted": true,
  "category": "69ab97f9ebdf72890f56b2bc",
  "createdAt": "2026-03-07T03:14:09.428Z",
  "updatedAt": "2026-03-07T03:14:27.049Z"
}
```

## Product Schema
```javascript
{
  title: String (required, unique),
  slug: String (unique, auto-generated from title),
  price: Number (default: 0, minimum: 0),
  description: String (optional),
  images: Array of Strings (default: ["https://i.imgur.com/cHddUCu.jpeg"]),
  isDeleted: Boolean (default: false, for soft delete),
  category: ObjectId (reference to category),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## Features
- ✅ Create new products
- ✅ Read products (all and by ID)
- ✅ Update products
- ✅ Delete products (soft delete)
- ✅ Auto-generate product slugs from titles
- ✅ Populate category information
- ✅ Timestamp tracking (createdAt, updatedAt)
- ✅ Soft delete implementation (isDeleted flag)

## Testing with Postman

### Create Category First
```
POST http://localhost:3000/api/v1/categories
{
  "name": "Electronics"
}
```

### Create Product
```
POST http://localhost:3000/api/v1/products
{
  "title": "iPhone 15 Pro",
  "price": 999,
  "category": "CATEGORY_ID_HERE",
  "description": "Latest Apple iPhone with advanced features",
  "images": ["https://i.imgur.com/cHddUCu.jpeg"]
}
```

## Setup Instructions
1. Install dependencies: `npm install`
2. Ensure MongoDB is running on `mongodb://localhost:27017`
3. Start the server: `npm start`
4. Server will be available at `http://localhost:3000`
