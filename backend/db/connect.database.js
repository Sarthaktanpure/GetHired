const path = require("path");
require("dotenv").config({path : path.resolve(__dirname, "../.env")});
const mongoose = require("mongoose");
// console.log(process.env.MONG_URI);

const connectDB = async () => {
  try {
    const response = await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to Database");
  } catch (err) {
    console.log("Failed to connect Database", err);
  }
};

module.exports = connectDB ;
