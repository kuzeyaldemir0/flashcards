const mongoose = require("mongoose")
const config = require("./config")

const connectToDatabase = async () => {
  await mongoose.connect(config.MONGODB_URI)
  console.log("Connected to MongoDB")
}

module.exports = connectToDatabase
