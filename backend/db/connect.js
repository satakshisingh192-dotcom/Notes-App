const mongoose = require('mongoose');
//const mongoose = require('mongoose');
const dns = require('dns');
dns.setServers(["1.1.1.1", "8.8.8.8"]);
mongoose.set('strictQuery', false);

const connectDB = async (url) => {
  try {

    await mongoose.connect(url);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('Error connecting to MongoDB:', err);
  }



}
module.exports = connectDB;