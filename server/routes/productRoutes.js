const express = require('express');
const router = express.Router();
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct, getCategories } = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/roleMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Categories route must be before /:id
router.get('/categories', getCategories);

router.route('/')
    .get(getProducts)
    .post(protect, admin, upload.array('images'), createProduct);

router.route('/:id')
    .get(getProductById)
    .put(protect, admin, upload.array('images'), updateProduct)
    .delete(protect, admin, deleteProduct);

module.exports = router;
