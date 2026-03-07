const express = require('express')
let router = express.Router()
let slugify = require('slugify')
let productSchema = require('../schemas/products');//Import MongoDB schema

// GET all products
router.get('/', async (req, res) => {
    try {
        let result = await productSchema.find({
            isDeleted: false
        }).populate('category');
        res.send(result)
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
})

// GET product by ID
router.get('/:id', async (req, res) => {
    try {
        let result = await productSchema.findOne({
            isDeleted: false,
            _id: req.params.id
        }).populate('category');
        if (!result) {
            res.status(404).send({ message: "ID NOT FOUND" })
        } else {
            res.send(result)
        }
    } catch (error) {
        res.status(404).send({ message: "something went wrong" })
    }
})

// CREATE new product
router.post('/', async (req, res) => {
    try {
        let newProduct = new productSchema({
            title: req.body.title,
            price: req.body.price,
            slug: slugify(req.body.title, {
                replacement: '-',
                lower: false,
                remove: undefined,
            }),
            description: req.body.description,
            category: req.body.category,
            images: req.body.images || ["https://i.imgur.com/cHddUCu.jpeg"]
        })
        await newProduct.save();
        await newProduct.populate('category');
        res.status(201).send(newProduct)
    } catch (error) {
        res.status(400).send({ message: error.message })
    }
})

// UPDATE product
router.put('/:id', async (req, res) => {
    try {
        let getProduct = await productSchema.findOne({
            isDeleted: false,
            _id: req.params.id
        });
        if (!getProduct) {
            res.status(404).send({ message: "ID NOT FOUND" })
        } else {
            let keys = Object.keys(req.body);
            for (const key of keys) {
                if (key !== '_id' && key !== 'createdAt') {
                    getProduct[key] = req.body[key];
                }
            }
            await getProduct.save();
            await getProduct.populate('category');
            res.status(200).send(getProduct)
        }
    } catch (error) {
        res.status(400).send({ message: error.message })
    }
})

// DELETE product (soft delete)
router.delete('/:id', async (req, res) => {
    try {
        let getProduct = await productSchema.findOne({
            isDeleted: false,
            _id: req.params.id
        });
        if (!getProduct) {
            res.status(404).send({ message: "ID NOT FOUND" })
        } else {
            getProduct.isDeleted = true;
            await getProduct.save();
            res.status(200).send(getProduct)
        }
    } catch (error) {
        res.status(400).send({ message: error.message })
    }
})

module.exports = router;