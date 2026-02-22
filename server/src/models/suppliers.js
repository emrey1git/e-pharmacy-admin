const mongoose = require('mongoose');


const supplierSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Contact name is required']
  },
  address: {
    type: String,
    required: [true, 'Address is required']
  },
  suppliers: {
    type: String,
    required: [true, 'Company name is required']
  },
  date: {
    type: String
  },
  amount: {
    type: Number, 
    required: [true, 'Amount is required']
  },
  status: {
    type: String,
    required: [true, 'Status is required'],
    enum: ['Active', 'Deactive'] 
  }
}, { timestamps: true });

module.exports = mongoose.model('Supplier', supplierSchema);