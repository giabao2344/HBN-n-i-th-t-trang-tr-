const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({

    name: String,

    price: Number,

    category: String,

    material: String,

    size: String,

    status: String,

    img: String,

    rating: Number,

    reviews: [{
        user: String,
        rating: Number,
        comment: String,
        date: { type: Date, default: Date.now }
    }]

});

module.exports = mongoose.model('Product', ProductSchema);