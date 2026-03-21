const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/product.routes');
const inventoryRoutes = require('./routes/inventory.routes');

const app = express();
app.use(express.json());

app.use('/api/products', productRoutes);
app.use('/api/inventories', inventoryRoutes);

// Khởi tạo server và database
const PORT = process.env.PORT || 3000;
const DB_URI = process.env.DB_URI || 'mongodb://localhost:27017/inventory_db';

mongoose.connect(DB_URI)
    .then(() => {
        console.log('Đã kết nối cơ sở dữ liệu MongoDB');
        app.listen(PORT, () => {
            console.log(`Server đang chạy tại http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Lỗi khi kết nối MongoDB:', error);
    });
