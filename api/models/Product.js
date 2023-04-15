const mongoose = require('mongoose');

const ProductSchema = mongoose.Schema({
    title:String,
    imgURL: String,
    desc:String,
    price: Number,
    stock: Boolean,
    size: Array,
    color:Array,
    categories: Array,
});

module.exports = mongoose.model('product', ProductSchema);