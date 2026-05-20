const express = require('express');

const router = express.Router();

let cart = [];


// ===============================
// GET CART
// ===============================
router.get('/', (req, res) => {

    res.json(cart);

});


// ===============================
// ADD TO CART
// ===============================
router.post('/', (req, res) => {

    const {
        productId,
        name,
        price,
        qty,
        img
    } = req.body;

    const existing = cart.find(
        item => item.productId === productId
    );

    if (existing) {

        existing.qty += qty;

    } else {

        cart.push({

            _id: Date.now().toString(),

            productId,
            name,
            price,
            qty,
            img

        });
    }

    res.json({
        success: true,
        cart
    });

});


// ===============================
// UPDATE QTY
// ===============================
router.put('/:id', (req, res) => {

    const item = cart.find(
        i => i._id === req.params.id
    );

    if (item) {

        item.qty = req.body.qty;

    }

    res.json({
        success: true
    });

});


// ===============================
// DELETE ITEM
// ===============================
router.delete('/:id', (req, res) => {

    cart = cart.filter(
        i => i._id !== req.params.id
    );

    res.json({
        success: true
    });

});

module.exports = router;
