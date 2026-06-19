/**
 * MongoDB Database Initialization Script
 * Creates collections with validation schemas for bill-bloom database
 */

require("dotenv").config();
const dns = require("dns");
const { MongoClient } = require("mongodb");
const schemas = require("./schemas");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

// MongoDB connection URL from .env file
const MONGO_URI = process.env.MONGO_URI || process.env.MongoDB_URI || "mongodb://localhost:27017";
const DB_NAME = "bill-bloom";

async function initializeDatabase() {
  const client = new MongoClient(MONGO_URI);

  try {
    // Connect to MongoDB
    await client.connect();
    console.log("✓ Connected to MongoDB");

    // Get database instance
    const db = client.db(DB_NAME);

    // List of collections to create
    const collections = ["users", "groups", "expenses", "settlements"];

    // Create each collection with validation schema
    for (const collectionName of collections) {
      try {
        // Check if collection already exists
        const existingCollections = await db
          .listCollections({ name: collectionName })
          .toArray();

        if (existingCollections.length > 0) {
          console.log(`⚠ Collection '${collectionName}' already exists`);
        } else {
          // Create collection with validator
          await db.createCollection(collectionName, {
            validator: schemas[collectionName].validator
          });
          console.log(`✓ Created collection: ${collectionName}`);
        }
      } catch (error) {
        console.error(`✗ Error creating collection '${collectionName}':`, error.message);
      }
    }

    // Create indexes for better query performance
    await createIndexes(db);

    console.log("\n✓ Database initialization completed successfully!");
  } catch (error) {
    console.error("✗ Database initialization failed:", error.message);
    process.exit(1);
  } finally {
    // Close the connection
    await client.close();
  }
}

async function createIndexes(db) {
  try {
    // Users collection indexes
    await db.collection("users").createIndex({ username: 1 }, { unique: true });
    await db.collection("users").createIndex({ email: 1 }, { unique: true });
    console.log("✓ Created indexes for 'users' collection");

    // Groups collection indexes
    await db.collection("groups").createIndex({ createdBy: 1 });
    await db.collection("groups").createIndex({ members: 1 });
    console.log("✓ Created indexes for 'groups' collection");

    // Expenses collection indexes
    await db.collection("expenses").createIndex({ paidBy: 1 });
    await db.collection("expenses").createIndex({ groupId: 1 });
    await db.collection("expenses").createIndex({ date: -1 });
    console.log("✓ Created indexes for 'expenses' collection");

    // Settlements collection indexes
    await db.collection("settlements").createIndex({ fromUser: 1, toUser: 1 });
    await db.collection("settlements").createIndex({ groupId: 1 });
    console.log("✓ Created indexes for 'settlements' collection");
  } catch (error) {
    console.error("✗ Error creating indexes:", error.message);
  }
}

// Run initialization if this file is executed directly
if (require.main === module) {
  initializeDatabase();
}

module.exports = { initializeDatabase };
