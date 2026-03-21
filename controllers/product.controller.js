const Product = require('../models/product.model');
const Inventory = require('../models/inventory.model');

exports.createProduct = async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);

        // Tạo Inventory tương ứng với Product vừa tạo
        await Inventory.create({
            product: newProduct._id,
            stock: 0,
            reserved: 0,
            soldCount: 0
        });

        res.status(201).json({
            message: 'Tạo sản phẩm và kho tương ứng thành công!',
            product: newProduct
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
