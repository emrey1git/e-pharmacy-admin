const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({

  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: [true, 'Order must belong to a customer']
  },
 
  address: {
    type: String,
    required: [true, 'Delivery address is required']
  },
  productsCount: {
    type: Number,
    required: [true, 'Number of products is required']
  },
  price: {
    type: Number,
    required: [true, 'Total price is required']
  },
  status: {
    type: String,
    required: [true, 'Order status is required'],
    enum: ['Completed', 'Confirmed', 'Pending', 'Cancelled', 'Processing', 'Shipped'], 
    default: 'Pending'
  },
  order_date: {
    type: String 
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);