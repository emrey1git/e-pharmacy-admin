const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'] 
  },
  stock: {
    type: Number,
    required: [true, 'Stock amount is required'] 
  },
  category: {
    type: String,
    required: [true, 'Category is required'] 
  },
  suppliers: {
    type: String
  },
  photo: {
    type: String 
  }
}, { timestamps: true }); 


module.exports = mongoose.model('Product', productSchema);