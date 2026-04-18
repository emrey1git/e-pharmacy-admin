import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Modeller (Dosya isimleri büyük harf ise burada da büyük olmalı!)
import Product from './models/Product.js';
import Supplier from './models/Suppliers.js';
import Customer from './models/customers.js';
import Order from './models/order.js';

// Veriler
import products from './data/products.json' with { type: 'json' };
import suppliers from './data/suppliers.json' with { type: 'json' };
import customers from './data/customers.json' with { type: 'json' };
import orders from './data/orders.json' with { type: 'json' };

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Veritabanına bağlandık... 🔌');

    // 1. Önce eski verileri temizliyoruz
    await Product.deleteMany({});
    await Supplier.deleteMany({});
    await Customer.deleteMany({});
    await Order.deleteMany({});
    console.log('Eski veriler temizlendi... 🧹');

    // 2. Yeni verileri yüklüyoruz
    await Product.insertMany(products);
    await Supplier.insertMany(suppliers);
    await Customer.insertMany(customers);
    await Order.insertMany(orders);

    console.log('Bütün veriler başarıyla yüklendi! 🌱');
    
    mongoose.connection.close();
    process.exit(0); 
  } catch (error) {
    console.error('Hata oluştu:', error);
    process.exit(1); 
  }
};

seedDatabase();