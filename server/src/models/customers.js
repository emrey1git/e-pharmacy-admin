const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Customer name is required"],
    },
    address: {
      type: String,
      required: [true, "Address is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
    },
    spent: {
      type: Number,
      default: 0,
    },
    register_date: {
      type: String,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Customer", productSchema);
