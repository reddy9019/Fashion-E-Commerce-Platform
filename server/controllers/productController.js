const { Product, ProductImage, Category } = require('../models');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    try {
        const products = await Product.findAll({
            include: [
                { model: ProductImage, as: 'images' },
                { model: Category }
            ]
        });
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [
                { model: ProductImage, as: 'images' },
                { model: Category }
            ]
        });

        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
    try {
        const fs = require('fs');
        fs.appendFileSync('debug_product.txt', `Req Body: ${JSON.stringify(req.body)}\n`);
        if (req.files) {
            fs.appendFileSync('debug_product.txt', `Req Files: ${req.files.map(f => f.filename).join(', ')}\n`);
        }

        const { name, description, price, discount_price, stock, category_id, fabric, care_instructions } = req.body;

        const product = await Product.create({
            name,
            description,
            price,
            discount_price,
            stock,
            category_id,
            fabric,
            care_instructions,
        });

        if (req.files) {
            const images = req.files.map(file => ({
                product_id: product.id,
                image_url: `/uploads/${file.filename}`
            }));
            await ProductImage.bulkCreate(images);
        }

        const createdProduct = await Product.findByPk(product.id, {
            include: [{ model: ProductImage, as: 'images' }]
        });

        res.status(201).json(createdProduct);
    } catch (error) {
        console.error(error);
        const fs = require('fs');
        fs.appendFileSync('debug_product.txt', `Error: ${error.message}\n`);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
    try {
        const { name, description, price, discount_price, stock, category_id, fabric, care_instructions } = req.body;

        const product = await Product.findByPk(req.params.id);

        if (product) {
            product.name = name || product.name;
            product.description = description || product.description;
            product.price = price || product.price;
            product.discount_price = discount_price || product.discount_price;
            product.stock = stock || product.stock;
            product.category_id = category_id || product.category_id;
            product.fabric = fabric || product.fabric;
            product.care_instructions = care_instructions || product.care_instructions;

            await product.save();

            // Simple Logic: if new images uploaded, clear old ones and add new? Or append?
            // For simplicity: Append if present.
            if (req.files && req.files.length > 0) {
                const images = req.files.map(file => ({
                    product_id: product.id,
                    image_url: `/uploads/${file.filename}`
                }));
                await ProductImage.bulkCreate(images);
            }

            const updatedProduct = await Product.findByPk(req.params.id, {
                include: [{ model: ProductImage, as: 'images' }]
            });

            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (product) {
            // Manually cascade delete related records to avoid FK constraint errors
            await ProductImage.destroy({ where: { product_id: req.params.id } });

            // Note: In a real app, you might want to preserve order history rather than deleting items
            // For now, we allow deletion to unblock the user
            const { OrderItem } = require('../models');
            await OrderItem.destroy({ where: { product_id: req.params.id } });

            await product.destroy();
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
};

const getCategories = async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    getCategories
};
