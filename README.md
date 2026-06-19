# Bill-Bloom Backend Application

A Node.js backend application for managing shared expenses and settlements between users using MongoDB.

## 📋 Project Structure

```
bill-bloom-backend/
├── db/
│   ├── schemas.js          # MongoDB collection schemas
│   ├── connection.js       # Database connection manager
│   ├── init.js            # Database initialization script
│   ├── models.js          # CRUD operation models
│   └── seed.js            # Sample data seeding script
├── src/
│   └── routes/
│       ├── users.js       # User operations
│       ├── groups.js      # Group operations
│       ├── expenses.js    # Expense operations
│       └── settlements.js # Settlement operations
├── server.js              # Main server entry point
├── package.json           # Project dependencies
├── .env                   # Environment variables (local only)
├── .env.example          # Environment configuration template
└── README.md             # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas account)
- npm

### 1. Installation

```bash
npm install
```

This installs:
- **mongodb**: MongoDB driver for Node.js
- **dotenv**: Environment variable management

### 2. Configure Database Connection

Create a `.env` file from the template:

```bash
cp .env.example .env
```

Update `.env` with your MongoDB connection string:

```env
# For MongoDB Atlas:
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/bill-bloom

# For Local MongoDB:
MONGO_URI=mongodb://localhost:27017
```

**Important:** Escape special characters in passwords using URL encoding:
- `&` → `%26`
- `@` → `%40`
- `:` → `%3A`

### 3. Initialize Database

Create collections with validation schemas:

```bash
npm run init-db
```

This creates 4 collections:
- **users** - User accounts
- **groups** - Expense groups
- **expenses** - Expense records
- **settlements** - Payment settlements

### 4. Seed Sample Data

Populate database with meaningful test data:

```bash
npm run seed
```

This inserts:
- **4 Users**: John, Jane, Mike, Sarah
- **2 Groups**: Trip to NYC, College Friends
- **8 Group Expenses**: 4 per group
- **20 Personal Expenses**: 5 per user
- **12 Settlement Records**: Payment arrangements

### 5. Start the Server

```bash
npm start
```

Server runs on: `http://localhost:3000`

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  username: String,        // Unique
  email: String,          // Unique
  password: String,       // Should be hashed
  createdAt: Date
}
```

### Groups Collection
```javascript
{
  _id: ObjectId,
  name: String,
  members: [ObjectId],    // User IDs
  createdBy: ObjectId,    // User ID
  createdAt: Date
}
```

### Expenses Collection
```javascript
{
  _id: ObjectId,
  description: String,
  amount: Number,
  paidBy: ObjectId,       // User ID
  participants: [ObjectId], // User IDs
  category: String,
  type: "group" | "personal",
  groupId: ObjectId,      // For group expenses
  date: Date,
  createdAt: Date
}
```

### Settlements Collection
```javascript
{
  _id: ObjectId,
  fromUser: ObjectId,     // User ID who owes
  toUser: ObjectId,       // User ID who is owed
  amount: Number,
  groupId: ObjectId,      // Group ID
  createdAt: Date
}
```

## 🔌 API Endpoints

### Health Check
```
GET /api/health
```

Response:
```json
{
  "status": "✓ Server running",
  "timestamp": "2026-06-11T10:30:00.000Z"
}
```

### Database Info
```
GET /api/db/info
```

Response:
```json
{
  "status": "✓ Connected",
  "database": "bill-bloom",
  "collections": ["users", "groups", "expenses", "settlements"]
}
```

## 💻 Using the Models

### Users Model

```javascript
const { usersModel } = require('./db/models');
const { connectDB } = require('./db/connection');

await connectDB();

// Create user
const userId = await usersModel.create({
  username: 'john_doe',
  email: 'john@example.com',
  password: 'hashed_password'
});

// Find user by ID
const user = await usersModel.findById(userId);

// Find by username
const user = await usersModel.findByUsername('john_doe');

// Find by email
const user = await usersModel.findByEmail('john@example.com');
```

### Groups Model

```javascript
const { groupsModel } = require('./db/models');

// Create group
const groupId = await groupsModel.create({
  name: 'Trip to NYC',
  createdBy: userId
});

// Get groups by user
const userGroups = await groupsModel.getGroupsByUser(userId);

// Add member
await groupsModel.addMember(groupId, newUserId);

// Remove member
await groupsModel.removeMember(groupId, userId);
```

### Expenses Model

```javascript
const { expensesModel } = require('./db/models');

// Create expense
const expenseId = await expensesModel.create({
  description: 'Dinner',
  amount: 120,
  paidBy: userId,
  participants: [userId1, userId2],
  category: 'Food',
  type: 'group',
  groupId: groupId,
  date: new Date()
});

// Get group expenses
const expenses = await expensesModel.getExpensesByGroup(groupId);

// Get user expenses
const userExpenses = await expensesModel.getExpensesByUser(userId);

// Delete expense
await expensesModel.deleteExpense(expenseId);
```

### Settlements Model

```javascript
const { settlementsModel } = require('./db/models');

// Create settlement
const settlementId = await settlementsModel.create({
  fromUser: debtorId,
  toUser: creditorId,
  amount: 50,
  groupId: groupId
});

// Get group settlements
const settlements = await settlementsModel.getSettlementsByGroup(groupId);

// Get user settlements
const userSettlements = await settlementsModel.getSettlementsByUser(userId);
```

## 🔧 Helper Routes

Quick access to route functions:

```javascript
const users = require('./src/routes/users');
const groups = require('./src/routes/groups');
const expenses = require('./src/routes/expenses');
const settlements = require('./src/routes/settlements');

// Users
const allUsers = await users.getAllUsers();
const user = await users.getUserById(userId);
await users.createUser(userData);

// Groups
const allGroups = await groups.getAllGroups();
const userGroups = await groups.getGroupsByUser(userId);
await groups.addMemberToGroup(groupId, userId);

// Expenses
const stats = await expenses.getExpenseStats();
const groupExpenses = await expenses.getExpensesByGroup(groupId);

// Settlements
const balance = await settlements.getUserBalance(userId);
const pending = await settlements.getSettlementsByUser(userId);
```

## 🧪 Testing the Setup

### 1. Verify Collections
```bash
mongosh  # or use MongoDB Compass
use bill-bloom
show collections
db.users.countDocuments()      # Should show 4
db.groups.countDocuments()     # Should show 2
db.expenses.countDocuments()   # Should show 28
db.settlements.countDocuments() # Should show 12
```

### 2. Test Connection
```bash
npm start
```

### 3. Query Sample Data
```javascript
const { connectDB, getCollections } = require('./db/connection');

await connectDB();
const { users, groups, expenses } = getCollections();

const allUsers = await users.find({}).toArray();
console.log(allUsers);
```

## 🔐 Security Best Practices

1. **Never commit `.env`** - It's in `.gitignore`
2. **Hash passwords** - Use bcrypt before storing
3. **Validate inputs** - Check all user inputs
4. **Escape special characters** - In MongoDB connection strings
5. **Use environment variables** - For sensitive data
6. **Enable MongoDB authentication** - In production

## 📝 Sample Data Overview

### Users (4)
- John Doe (john@example.com)
- Jane Smith (jane@example.com)
- Mike Johnson (mike@example.com)
- Sarah Williams (sarah@example.com)

### Groups (2)
1. **Trip to NYC** (Created by John)
   - Members: John, Jane, Mike
   - Expenses: $805 total

2. **College Friends** (Created by Jane)
   - Members: Jane, Mike, Sarah
   - Expenses: $325 total

### Expense Categories
- Food
- Travel
- Entertainment
- Accommodation
- Utilities
- Personal
- Health
- Shopping
- Home

## 🛠️ Troubleshooting

### Connection Errors
```
Error: querySrv ECONNREFUSED
```
- Check MongoDB cluster is running
- Verify IP is whitelisted in MongoDB Atlas
- Confirm credentials are correct

### Invalid Connection String
```
Error: Invalid URI scheme "mongodb"
```
- Ensure `MONGO_URI` in `.env` has correct format
- Use `mongodb://` for local or `mongodb+srv://` for Atlas

### Collection Already Exists
```
Error: namespace already exists
```
- Run seed script multiple times is fine (clears and recreates)
- Or manually delete collections in MongoDB

## 📚 Additional Resources

- [MongoDB Documentation](https://docs.mongodb.com)
- [MongoDB Node Driver](https://www.mongodb.com/docs/drivers/node/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Object Data Modeling](https://www.mongodb.com/blog/post/building-with-patterns-a-summary)

## 📄 License

ISC

## 👨‍💻 Author

Bill-Bloom Development Team
