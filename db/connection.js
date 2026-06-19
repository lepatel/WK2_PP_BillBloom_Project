/**
 * MongoDB Connection Manager
 * Handles connection to bill-bloom database
 */

require("dotenv").config();
const dns = require("dns");
const { MongoClient } = require("mongodb");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const MONGO_URI = process.env.MONGO_URI || process.env.MongoDB_URI || "mongodb://localhost:27017";
const DB_NAME = "bill-bloom";

let db = null;

async function connectDB() {
  if (db) {
    return db;
  }

  try {
    const client = new MongoClient(MONGO_URI);
    await client.connect();
    db = client.db(DB_NAME);
    console.log("✓ Connected to bill-bloom database");
    return db;
  } catch (error) {
    console.error("✗ Failed to connect to MongoDB:", error.message);
    throw error;
  }
}

function getDB() {
  if (!db) {
    throw new Error("Database not connected. Call connectDB() first.");
  }
  return db;
}

// Collection getters
const getCollections = () => ({
  users: getDB().collection("users"),
  groups: getDB().collection("groups"),
  expenses: getDB().collection("expenses"),
  settlements: getDB().collection("settlements")
});

module.exports = {
  connectDB,
  getDB,
  getCollections
};
