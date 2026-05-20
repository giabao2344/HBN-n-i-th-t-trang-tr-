const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Routes
const authRoutes = require('./routes/authRoutes');

// Models
const Cart = require('./models/Cart');
const Product = require('./models/Product');

const app = express();


// ===============================
// Middleware
// ===============================
app.use(cors());
app.use(express.json());


// ===============================
// Static Folder
// ===============================
app.use(express.static(path.join(__dirname, 'public')));


// ===============================
// MongoDB Connection
// ===============================
mongoose.connect('mongodb://127.0.0.1:27017/atelier_cart')

.then(() => {
    console.log('✅ MongoDB Connected');
})

.catch((err) => {
    console.log('❌ MongoDB Error:', err);
});


// ===============================
// Auth Routes
// ===============================
app.use('/api/auth', authRoutes);

// ===============================
// CART API
// ===============================


// GET CART ITEMS
app.get('/api/cart', async (req, res) => {

    try {

        const items = await Cart.find();

        res.json(items);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});


// ADD TO CART
app.post('/api/cart', async (req, res) => {

    try {

        const {
            productId,
            name,
            price,
            qty,
            img
        } = req.body;


        // CHECK EXISTING
        let existing = await Cart.findOne({
            productId: productId
        });


        // IF EXIST
        if (existing) {

            existing.qty += Number(qty);

            await existing.save();

            return res.json(existing);

        }


        // CREATE NEW
        const item = new Cart({

            productId,
            name,
            price: Number(price),
            qty: Number(qty),
            img

        });

        await item.save();

        res.status(201).json(item);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: err.message
        });

    }

});


// UPDATE QTY
app.put('/api/cart/:id', async (req, res) => {

    try {

        const item = await Cart.findById(req.params.id);

        if (!item) {

            return res.status(404).json({
                error: 'Item not found'
            });

        }

        item.qty = Number(req.body.qty);

        await item.save();

        res.json(item);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});


// DELETE ITEM
app.delete('/api/cart/:id', async (req, res) => {

    try {

        await Cart.findByIdAndDelete(req.params.id);

        res.json({
            success: true
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

// ===============================
// PRODUCTS API
// ===============================

// Get all products
app.get('/api/products', async (req, res) => {

    try {

        const {
            search,
            category,
            min,
            max,
            sort
        } = req.query;

        let filter = {};

        // Search
        if (search) {

            filter.name = {
                $regex: search,
                $options: 'i'
            };
        }

        // Category
        if (category && category !== 'all') {

            filter.category = category;
        }

        // Price
        if (min || max) {

            filter.price = {};

            if (min) {
                filter.price.$gte = Number(min);
            }

            if (max) {
                filter.price.$lte = Number(max);
            }
        }

        let query = Product.find(filter);

        // Sort
        if (sort === 'low') {

            query = query.sort({ price: 1 });
        }

        if (sort === 'high') {

            query = query.sort({ price: -1 });
        }

        const products = await query;

        res.json(products);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });
    }
});


// ===============================
// Add Product Review
// ===============================
app.post('/api/products/:id/review', async (req, res) => {

    try {

        const {
            user,
            rating,
            comment
        } = req.body;

        const product = await Product.findById(req.params.id);

        if (!product) {

            return res.status(404).json({
                error: 'Product not found'
            });
        }

        product.reviews.push({
            user,
            rating,
            comment
        });

        await product.save();

        res.status(201).json(product);

    } catch (err) {

        res.status(400).json({
            error: err.message
        });
    }
});


// ===============================
// Home Route
// ===============================
app.get('/', (req, res) => {

    res.sendFile(
        path.join(__dirname, 'public', 'index.html')
    );
});


// ===============================
// Start Server
// ===============================
const PORT = 3000;

app.listen(PORT, () => {

    console.log(
        `🚀 Server running at http://localhost:${PORT}`
    );
});