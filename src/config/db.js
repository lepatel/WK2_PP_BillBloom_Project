const mongoose = require("mongoose");

async function connectDB() {
  const uri =
    process.env.MONGODB_URI ||
    process.env.MongoDB_URI ||
    process.env.MONGO_URI ||
    "mongodb://127.0.0.1:27017/bill-bloom";
  await mongoose.connect(uri, {
    dbName: "bill-bloom"
  });
  console.log("MongoDB connected");
}

module.exports = {
  connectDB
};
