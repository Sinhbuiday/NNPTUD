const Inventory = require('../models/inventory.model');

exports.getAllInventories = async (req, res) => {
    try {
        const inventories = await Inventory.find().populate('product');
        res.status(200).json(inventories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getInventoryById = async (req, res) => {
    try {
        const inventory = await Inventory.findById(req.params.id).populate('product');
        if (!inventory) {
            return res.status(404).json({ message: 'Không tìm thấy thông tin kho!' });
        }
        res.status(200).json(inventory);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.addStock = async (req, res) => {
    try {
        const { product, quantity } = req.body;
        const inventory = await Inventory.findOneAndUpdate(
            { product: product },
            { $inc: { stock: quantity } },
            { new: true }
        );
        if (!inventory) return res.status(404).json({ message: 'Inventory không tồn tại' });
        res.status(200).json({ message: 'Thêm stock thành công', inventory });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.removeStock = async (req, res) => {
    try {
        const { product, quantity } = req.body;
        const inventory = await Inventory.findOneAndUpdate(
            { product: product, stock: { $gte: quantity } },
            { $inc: { stock: -quantity } },
            { new: true }
        );
        if (!inventory) {
            return res.status(400).json({ message: 'Tồn kho không đủ để giảm hoặc không tìm thấy Product' });
        }
        res.status(200).json({ message: 'Giảm stock thành công', inventory });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.reservation = async (req, res) => {
    try {
        const { product, quantity } = req.body;
        const inventory = await Inventory.findOneAndUpdate(
            { product: product, stock: { $gte: quantity } },
            {
                $inc: {
                    stock: -quantity,
                    reserved: quantity
                }
            },
            { new: true }
        );
        if (!inventory) {
            return res.status(400).json({ message: 'Stock không đủ để đặt trước' });
        }
        res.status(200).json({ message: 'Đã reserve thành công', inventory });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.sold = async (req, res) => {
    try {
        const { product, quantity } = req.body;
        const inventory = await Inventory.findOneAndUpdate(
            { product: product, reserved: { $gte: quantity } },
            {
                $inc: {
                    reserved: -quantity,
                    soldCount: quantity
                }
            },
            { new: true }
        );
        if (!inventory) {
            return res.status(400).json({ message: 'Số lượng reserved không đủ để chuyển sang Sold' });
        }
        res.status(200).json({ message: 'Đã chuyển thành Sold thành công', inventory });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
