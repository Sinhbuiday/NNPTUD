# NNPTUD-S3 - Products API with MongoDB

A complete Node.js Express API for managing products with MongoDB integration.

## 🚀 CRUD Operations Implemented

### ✅ CREATE (POST)
- Create new products with title, price, description, images, and category reference
- Auto-generate slugs from product titles
- Validate required fields

### ✅ READ (GET)
- Get all products (filters out deleted items)
- Get product by ID
- Populate category information automatically

### ✅ UPDATE (PUT)
- Update product properties
- Preserve creation timestamp
- Update modification timestamp

### ✅ DELETE (Soft Delete)
- Mark products as deleted without removing from database
- Keep historical data intact
- Deleted items are filtered out from GET requests

## 📋 Product Schema
```javascript
{
  title: String (required, unique),
  slug: String (unique, auto-generated),
  price: Number (default: 0, min: 0),
  description: String,
  images: Array[String],
  isDeleted: Boolean (default: false),
  category: ObjectId (reference),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## 🛠️ Tech Stack
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database  
- **Mongoose** - ODM
- **Slugify** - Auto-generate slugs

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/products` | Get all products |
| GET | `/api/v1/products/:id` | Get product by ID |
| POST | `/api/v1/products` | Create new product |
| PUT | `/api/v1/products/:id` | Update product |
| DELETE | `/api/v1/products/:id` | Delete product |

## 🏃 Getting Started

### Prerequisites
- Node.js installed
- MongoDB running locally

### Installation
```bash
npm install
```

### Running the Server
```bash
npm start
```

The server will start on `http://localhost:3000` and connected to MongoDB at `mongodb://localhost:27017/NNPTUD-S3`

## 🧪 Testing with Postman

### 1. Create a Category (Required)
```
POST http://localhost:3000/api/v1/categories
{
  "name": "Electronics"
}
```
Copy the returned `_id`

### 2. Create a Product
```
POST http://localhost:3000/api/v1/products
Content-Type: application/json

{
  "title": "iPhone 15 Pro",
  "price": 999,
  "category": "PASTE_CATEGORY_ID_HERE",
  "description": "Latest Apple iPhone with advanced features",
  "images": ["https://i.imgur.com/cHddUCu.jpeg"]
}
```

### 3. Get All Products
```
GET http://localhost:3000/api/v1/products
```

### 4. Get Product by ID
```
GET http://localhost:3000/api/v1/products/PRODUCT_ID
```

### 5. Update Product
```
PUT http://localhost:3000/api/v1/products/PRODUCT_ID
Content-Type: application/json

{
  "price": 899,
  "description": "Updated description"
}
```

### 6. Delete Product
```
DELETE http://localhost:3000/api/v1/products/PRODUCT_ID
```

## 📚 Documentation
- See [API_DOCS.md](./API_DOCS.md) for detailed API documentation
- Response examples and error handling included

## 🔄 Push to GitHub

To push this project to GitHub:

```bash
# Create a new repository on GitHub

# Add remote (replace with your repository URL)
git remote add origin https://github.com/YOUR_USERNAME/NNPTUD-S3.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 📝 Git History
```
f6c1791 - Fix category route and test CRUD operations
85035f7 - Implement CRUD operations for products with MongoDB integration
```

## ✨ Features
- Complete CRUD operations for products
- Soft delete implementation
- Auto-generated slugs for products
- Category relationship support
- Timestamp tracking (createdAt, updatedAt)
- MongoDB integration with Mongoose
- Express error handling

## 👤 Author
NNPTUD-S3 Team

---

**Start Date:** March 7, 2026  
**Status:** ✅ Complete CRUD Implementation
