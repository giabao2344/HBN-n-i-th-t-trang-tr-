const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({

    productId: {
        type: String,
        required: true
    },

    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    qty: {
        type: Number,
        default: 1
    },

    img: {
        type: String
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Cart', cartSchema);
