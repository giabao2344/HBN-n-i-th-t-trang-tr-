const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://127.0.0.1:27017/atelier_cart');

const products = [

{
    name: 'Velvet Ottoman',
    price: 399,
    category: 'Seating',
    material: 'Oak / Velvet',
    size: '45x45x40 cm',
    status: 'In Stock',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7'
},

{
    name: 'Sleek Nordic Sofa',
    price: 1299,
    category: 'Seating',
    material: 'Linen / Pine',
    size: '210x95x85 cm',
    status: 'Limited',
    rating: 4,
    img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7'
}

];

async function seed() {

    await Product.deleteMany();

    await Product.insertMany(products);

    console.log('Products Added');

    process.exit();
}

seed();