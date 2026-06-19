/**
 * Database Seed Script
 * Populates the bill-bloom database with meaningful test data
 */

require("dotenv").config();
const dns = require("dns");
const { MongoClient, ObjectId } = require("mongodb");
const { usersModel, groupsModel, expensesModel, settlementsModel } = require("./models");
const { connectDB, getCollections } = require("./connection");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const MONGO_URI = process.env.MONGO_URI || process.env.MongoDB_URI || "mongodb://localhost:27017";
const DB_NAME = "bill-bloom";

async function seedDatabase() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log("✓ Connected to MongoDB");

    const db = client.db(DB_NAME);

    // Clear existing data
    console.log("\n🗑️  Clearing existing data...");
    await db.collection("users").deleteMany({});
    await db.collection("groups").deleteMany({});
    await db.collection("expenses").deleteMany({});
    await db.collection("settlements").deleteMany({});
    console.log("✓ Collections cleared");

    // ============= CREATE USERS =============
    console.log("\n👥 Creating users...");
    const users = await db.collection("users").insertMany([
      {
        username: "john_doe",
        email: "john@example.com",
        password: "hashed_password_123",
        createdAt: new Date()
      },
      {
        username: "jane_smith",
        email: "jane@example.com",
        password: "hashed_password_456",
        createdAt: new Date()
      },
      {
        username: "mike_johnson",
        email: "mike@example.com",
        password: "hashed_password_789",
        createdAt: new Date()
      },
      {
        username: "sarah_williams",
        email: "sarah@example.com",
        password: "hashed_password_000",
        createdAt: new Date()
      }
    ]);

    const userIds = users.insertedIds;
    console.log("✓ Created 4 users");
    console.log(`  - John Doe: ${userIds[0]}`);
    console.log(`  - Jane Smith: ${userIds[1]}`);
    console.log(`  - Mike Johnson: ${userIds[2]}`);
    console.log(`  - Sarah Williams: ${userIds[3]}`);

    // ============= CREATE GROUPS =============
    console.log("\n👫 Creating groups...");
    const groups = await db.collection("groups").insertMany([
      {
        name: "Trip to NYC",
        members: [userIds[0], userIds[1], userIds[2]], // John, Jane, Mike
        createdBy: userIds[0],
        createdAt: new Date()
      },
      {
        name: "College Friends",
        members: [userIds[1], userIds[2], userIds[3]], // Jane, Mike, Sarah
        createdBy: userIds[1],
        createdAt: new Date()
      }
    ]);

    const groupIds = groups.insertedIds;
    console.log("✓ Created 2 groups");
    console.log(`  - Trip to NYC: ${groupIds[0]} (Members: John, Jane, Mike)`);
    console.log(`  - College Friends: ${groupIds[1]} (Members: Jane, Mike, Sarah)`);

    // ============= CREATE GROUP EXPENSES =============
    console.log("\n💸 Creating group expenses...");

    // Trip to NYC expenses (4 expenses)
    const tripExpenses = await db.collection("expenses").insertMany([
      {
        description: "Hotel Booking",
        amount: 450,
        paidBy: userIds[0], // John
        participants: [userIds[0], userIds[1], userIds[2]], // All 3
        category: "Accommodation",
        type: "group",
        groupId: groupIds[0],
        date: new Date("2026-06-05"),
        createdAt: new Date()
      },
      {
        description: "Restaurant Dinner",
        amount: 120,
        paidBy: userIds[1], // Jane
        participants: [userIds[0], userIds[1], userIds[2]], // All 3
        category: "Food",
        type: "group",
        groupId: groupIds[0],
        date: new Date("2026-06-06"),
        createdAt: new Date()
      },
      {
        description: "Taxi & Transport",
        amount: 85,
        paidBy: userIds[2], // Mike
        participants: [userIds[0], userIds[1], userIds[2]], // All 3
        category: "Travel",
        type: "group",
        groupId: groupIds[0],
        date: new Date("2026-06-07"),
        createdAt: new Date()
      },
      {
        description: "Museum & Activities",
        amount: 150,
        paidBy: userIds[0], // John
        participants: [userIds[0], userIds[1], userIds[2]], // All 3
        category: "Entertainment",
        type: "group",
        groupId: groupIds[0],
        date: new Date("2026-06-08"),
        createdAt: new Date()
      }
    ]);

    // College Friends expenses (4 expenses)
    const collegeExpenses = await db.collection("expenses").insertMany([
      {
        description: "Dinner at Italian Restaurant",
        amount: 95,
        paidBy: userIds[1], // Jane
        participants: [userIds[1], userIds[2], userIds[3]], // All 3
        category: "Food",
        type: "group",
        groupId: groupIds[1],
        date: new Date("2026-06-01"),
        createdAt: new Date()
      },
      {
        description: "Movie Night & Popcorn",
        amount: 45,
        paidBy: userIds[2], // Mike
        participants: [userIds[1], userIds[2], userIds[3]], // All 3
        category: "Entertainment",
        type: "group",
        groupId: groupIds[1],
        date: new Date("2026-06-02"),
        createdAt: new Date()
      },
      {
        description: "Bar & Drinks",
        amount: 80,
        paidBy: userIds[3], // Sarah
        participants: [userIds[1], userIds[2], userIds[3]], // All 3
        category: "Drinks",
        type: "group",
        groupId: groupIds[1],
        date: new Date("2026-06-03"),
        createdAt: new Date()
      },
      {
        description: "Sunday Brunch",
        amount: 105,
        paidBy: userIds[1], // Jane
        participants: [userIds[1], userIds[2], userIds[3]], // All 3
        category: "Food",
        type: "group",
        groupId: groupIds[1],
        date: new Date("2026-06-04"),
        createdAt: new Date()
      }
    ]);

    console.log("✓ Created 8 group expenses (4 per group)");
    console.log(`  - Trip to NYC: 4 expenses totaling $805`);
    console.log(`  - College Friends: 4 expenses totaling $325`);

    // ============= CREATE PERSONAL EXPENSES =============
    console.log("\n💳 Creating personal expenses...");

    const personalExpensesData = [
      // John's personal expenses
      {
        userId: userIds[0],
        expenses: [
          { desc: "Grocery Shopping", amount: 45, cat: "Food", date: "2026-05-20" },
          { desc: "Gas", amount: 50, cat: "Travel", date: "2026-05-21" },
          { desc: "Phone Bill", amount: 60, cat: "Utilities", date: "2026-05-22" },
          { desc: "Gym Membership", amount: 30, cat: "Health", date: "2026-05-23" },
          { desc: "Book Purchase", amount: 25, cat: "Entertainment", date: "2026-05-24" }
        ]
      },
      // Jane's personal expenses
      {
        userId: userIds[1],
        expenses: [
          { desc: "Coffee & Snacks", amount: 15, cat: "Food", date: "2026-05-20" },
          { desc: "Haircut", amount: 40, cat: "Personal", date: "2026-05-21" },
          { desc: "Electricity Bill", amount: 75, cat: "Utilities", date: "2026-05-22" },
          { desc: "Dinner Solo", amount: 35, cat: "Food", date: "2026-05-23" },
          { desc: "Clothing", amount: 80, cat: "Shopping", date: "2026-05-24" }
        ]
      },
      // Mike's personal expenses
      {
        userId: userIds[2],
        expenses: [
          { desc: "Video Game", amount: 60, cat: "Entertainment", date: "2026-05-20" },
          { desc: "Restaurant Lunch", amount: 25, cat: "Food", date: "2026-05-21" },
          { desc: "Internet Bill", amount: 40, cat: "Utilities", date: "2026-05-22" },
          { desc: "Car Maintenance", amount: 150, cat: "Travel", date: "2026-05-23" },
          { desc: "Concert Ticket", amount: 100, cat: "Entertainment", date: "2026-05-24" }
        ]
      },
      // Sarah's personal expenses
      {
        userId: userIds[3],
        expenses: [
          { desc: "Yoga Classes", amount: 50, cat: "Health", date: "2026-05-20" },
          { desc: "Takeout", amount: 22, cat: "Food", date: "2026-05-21" },
          { desc: "Water Bill", amount: 30, cat: "Utilities", date: "2026-05-22" },
          { desc: "Spa Treatment", amount: 120, cat: "Personal", date: "2026-05-23" },
          { desc: "Plants & Flowers", amount: 35, cat: "Home", date: "2026-05-24" }
        ]
      }
    ];

    for (const userData of personalExpensesData) {
      const expenseDocs = userData.expenses.map(exp => ({
        description: exp.desc,
        amount: exp.amount,
        paidBy: userData.userId,
        participants: [userData.userId],
        category: exp.cat,
        type: "personal",
        date: new Date(exp.date),
        createdAt: new Date()
      }));

      await db.collection("expenses").insertMany(expenseDocs);
    }

    console.log("✓ Created 20 personal expenses (5 per user)");

    // ============= CREATE SETTLEMENTS =============
    console.log("\n🔄 Creating settlements...");

    // Calculate and create settlements for Trip to NYC
    const tripSettlements = [
      // From trip expenses, calculate who owes whom
      {
        fromUser: userIds[1], // Jane owes John for hotel
        toUser: userIds[0],
        amount: 150,
        groupId: groupIds[0],
        createdAt: new Date()
      },
      {
        fromUser: userIds[2], // Mike owes John for hotel
        toUser: userIds[0],
        amount: 150,
        groupId: groupIds[0],
        createdAt: new Date()
      },
      {
        fromUser: userIds[0], // John owes Jane for dinner
        toUser: userIds[1],
        amount: 40,
        groupId: groupIds[0],
        createdAt: new Date()
      },
      {
        fromUser: userIds[2], // Mike owes Jane for dinner
        toUser: userIds[1],
        amount: 40,
        groupId: groupIds[0],
        createdAt: new Date()
      },
      {
        fromUser: userIds[0], // John owes Mike for transport
        toUser: userIds[2],
        amount: 28.33,
        groupId: groupIds[0],
        createdAt: new Date()
      },
      {
        fromUser: userIds[1], // Jane owes Mike for transport
        toUser: userIds[2],
        amount: 28.33,
        groupId: groupIds[0],
        createdAt: new Date()
      }
    ];

    // Settlements for College Friends
    const collegeSettlements = [
      {
        fromUser: userIds[2], // Mike owes Jane for dinner
        toUser: userIds[1],
        amount: 31.67,
        groupId: groupIds[1],
        createdAt: new Date()
      },
      {
        fromUser: userIds[3], // Sarah owes Jane for dinner
        toUser: userIds[1],
        amount: 31.67,
        groupId: groupIds[1],
        createdAt: new Date()
      },
      {
        fromUser: userIds[1], // Jane owes Mike for movie
        toUser: userIds[2],
        amount: 15,
        groupId: groupIds[1],
        createdAt: new Date()
      },
      {
        fromUser: userIds[3], // Sarah owes Mike for movie
        toUser: userIds[2],
        amount: 15,
        groupId: groupIds[1],
        createdAt: new Date()
      },
      {
        fromUser: userIds[1], // Jane owes Sarah for drinks
        toUser: userIds[3],
        amount: 26.67,
        groupId: groupIds[1],
        createdAt: new Date()
      },
      {
        fromUser: userIds[2], // Mike owes Sarah for drinks
        toUser: userIds[3],
        amount: 26.67,
        groupId: groupIds[1],
        createdAt: new Date()
      }
    ];

    await db.collection("settlements").insertMany([...tripSettlements, ...collegeSettlements]);
    console.log("✓ Created 12 settlement records");

    // ============= SUMMARY =============
    console.log("\n" + "=".repeat(50));
    console.log("📊 DATABASE SEEDING COMPLETED SUCCESSFULLY!");
    console.log("=".repeat(50));
    console.log("\n📈 Summary:");
    console.log("  ✓ 4 Users created");
    console.log("  ✓ 2 Groups created");
    console.log("  ✓ 8 Group expenses created");
    console.log("  ✓ 20 Personal expenses created (5 per user)");
    console.log("  ✓ 12 Settlement records created");
    console.log("\n💾 Total Documents: 46");
    console.log("\n" + "=".repeat(50) + "\n");

  } catch (error) {
    console.error("✗ Seeding failed:", error.message);
    process.exit(1);
  } finally {
    await client.close();
  }
}

if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };
