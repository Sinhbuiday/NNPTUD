# User & Role Management API

## 📋 Mô tả
Backend API quản lý User và Role với các chức năng CRUD, enable/disable user, và quản lý role.

## 🔧 Công nghệ sử dụng
- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **dotenv** cho environment variables

## 📦 Cài đặt

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Cấu hình MongoDB
Đảm bảo MongoDB đang chạy trên `localhost:27017` hoặc cập nhật `MONGODB_URI` trong file `.env`

### 3. Khởi động server
```bash
npm start          # Production
npm run dev        # Development (với nodemon)
```

Server sẽ chạy trên `http://localhost:3000`

---

## 📚 API Endpoints

### **USER ENDPOINTS**

#### 1. Get All Users (có query filter username)
```
GET /api/users
GET /api/users?username=john
```
**Query Parameters:**
- `username` (optional): Tìm kiếm user theo username (case-insensitive)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "username": "john_doe",
      "email": "john@example.com",
      "fullName": "John Doe",
      "status": true,
      "role": {...},
      "loginCount": 5
    }
  ]
}
```

#### 2. Get User by ID
```
GET /api/users/:id
```

#### 3. Create User
```
POST /api/users
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123",
  "email": "john@example.com",
  "fullName": "John Doe",
  "avatarUrl": "https://...",
  "role": "roleObjectId"
}
```

#### 4. Update User
```
PUT /api/users/:id
Content-Type: application/json

{
  "fullName": "John Updated",
  "status": true
}
```

#### 5. Delete User (Soft Delete)
```
DELETE /api/users/:id
```

#### 6. Enable User (Set status = true)
```
POST /api/users/enable
Content-Type: application/json

{
  "email": "john@example.com",
  "username": "john_doe"
}
```

#### 7. Disable User (Set status = false)
```
POST /api/users/disable
Content-Type: application/json

{
  "email": "john@example.com",
  "username": "john_doe"
}
```

---

### **ROLE ENDPOINTS**

#### 1. Get All Roles
```
GET /api/roles
```

#### 2. Get Role by ID
```
GET /api/roles/:id
```

#### 3. Create Role
```
POST /api/roles
Content-Type: application/json

{
  "name": "Admin",
  "description": "Administrator role"
}
```

#### 4. Delete Role (Soft Delete)
```
DELETE /api/roles/:id
```

#### 5. Get All Users by Role ID
```
GET /api/roles/:roleId/users
```
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "username": "user1",
      "email": "user1@example.com",
      "role": {
        "_id": "roleId",
        "name": "Admin"
      }
    }
  ]
}
```

---

## 📊 Cấu trúc Database

### **Role Schema**
```javascript
{
  name: String (unique, required),
  description: String (default: ""),
  timestamp: Date (default: now)
}
```

### **User Schema**
```javascript
{
  username: String (unique, required),
  password: String (required),
  email: String (unique, required),
  fullName: String (default: ""),
  avatarUrl: String (default: "https://i.sstatic.net/l60Hf.png"),
  status: Boolean (default: false),
  role: ObjectID (ref: 'Role'),
  loginCount: Number (default: 0, min: 0),
  isDeleted: Boolean (default: false) [Soft Delete],
  timestamp: Date (default: now)
}
```

---

## 🎯 Tính năng chính

✅ **CRUD Operations** cho User và Role  
✅ **Soft Delete** - xoá mềm (không xoá khỏi DB)  
✅ **Query Filter** - tìm kiếm user theo username  
✅ **Enable/Disable User** - thay đổi status  
✅ **Role-based Users** - lấy tất cả user theo role  
✅ **Populated Relations** - tự động nạp dữ liệu role  

---

## 📝 Ghi chú

- Tất cả các endpoint được bảo vệ bằng kiểm tra `isDeleted` field
- Username và Email là unique indexes
- loginCount có minimum value là 0
- Soft delete giữ lại dữ liệu trong database (chỉ đánh dấu isDeleted = true)

---

## 🔐 Lưu ý bảo mật

⚠️ **Cảnh báo**: Hiện tại password được lưu trữ dưới dạng plain text.  
🔒 **Khuyến nghị**: Sử dụng bcryptjs để hash password trước khi lưu:
```javascript
const bcrypt = require('bcryptjs');
const hashedPassword = await bcrypt.hash(password, 10);
```

