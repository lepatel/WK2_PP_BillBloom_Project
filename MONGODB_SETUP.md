# Bill-Bloom MongoDB Setup Guide

## Collections Overview

This project uses MongoDB with 4 main collections for managing group expenses.

### 1. **users** Collection
Stores user account information.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | ObjectId | Yes | MongoDB unique identifier |
| `username` | String | Yes | Unique username |
| `email` | String | Yes | User's email (unique) |
| `password` | String | Yes | Hashed password |
| `createdAt` | Date | No | Account creation timestamp |

**Indexes:**
- `username` (unique)
- `email` (unique)

---

### 2. **groups** Collection
Stores group information for shared expenses.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | ObjectId | Yes | MongoDB unique identifier |
| `name` | String | Yes | Group name |
| `members` | Array[ObjectId] | Yes | Array of user IDs in the group |
| `createdBy` | ObjectId | Yes | User ID who created the group |
| `createdAt` | Date | No | Group creation timestamp |

**Indexes:**
- `createdBy`
- `members`

---

### 3. **expenses** Collection
Stores individual expense records.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | ObjectId | Yes | MongoDB unique identifier |
| `description` | String | Yes | Expense description |
| `amount` | Number | Yes | Total expense amount |
| `paidBy` | ObjectId | Yes | User ID who paid |
| `participants` | Array[ObjectId] | Yes | User IDs involved in expense |
| `category` | String | Yes | Category (e.g., "Food", "Travel") |
| `type` | String | Yes | "group" or "personal" |
| `groupId` | ObjectId | No | Group ID (for group expenses) |
| `date` | Date | Yes | When expense occurred |
| `createdAt` | Date | No | Record creation timestamp |

**Indexes:**
- `paidBy`
- `groupId`
- `date` (descending)

---

### 4. **settlements** Collection
Stores payment settlements between users.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | ObjectId | Yes | MongoDB unique identifier |
| `fromUser` | ObjectId | Yes | User ID who owes money |
| `toUser` | ObjectId | Yes | User ID who receives money |
| `amount` | Number | Yes | Settlement amount |
| `groupId` | ObjectId | Yes | Group ID for this settlement |
| `createdAt` | Date | No | Settlement timestamp |

**Indexes:**
- `fromUser` + `toUser` (compound)
- `groupId`

---

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed locally or access to MongoDB Atlas

### Step 1: Install Dependencies
```bash
npm install mongodb
```

### Step 2: Set MongoDB URI (Optional)
If using MongoDB Atlas or remote connection, set environment variable:
```bash
# Windows PowerShell
$env:MONGO_URI="mongodb+srv://username:password@cluster.mongodb.net/bill-bloom"

# Windows Command Prompt
set MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/bill-bloom

# Linux/Mac
export MONGO_URI="mongodb+srv://username:password@cluster.mongodb.net/bill-bloom"
```

### Step 3: Initialize Database
```bash
node db/init.js
```

This will:
- Create all 4 collections
- Apply validation schemas
- Create indexes for optimal performance

---

## Usage Example

```javascript
const { connectDB, getCollections } = require('./db/connection');

async function example() {
  // Connect to database
  await connectDB();
  
  // Get collections
  const { users, expenses, groups, settlements } = getCollections();
  
  // Insert a user
  const user = await users.insertOne({
    username: "john_doe",
    email: "john@example.com",
    password: "hashed_password_here",
    createdAt: new Date()
  });
  
  // Find user
  const foundUser = await users.findOne({ username: "john_doe" });
  
  // Insert an expense
  const expense = await expenses.insertOne({
    description: "Lunch",
    amount: 30,
    paidBy: user.insertedId,
    participants: [user.insertedId],
    category: "Food",
    type: "personal",
    date: new Date(),
    createdAt: new Date()
  });
}
```

---

## Verification

To verify collections were created successfully:

### Using MongoDB Shell (mongosh)
```bash
# Connect to MongoDB
mongosh

# Switch to bill-bloom database
use bill-bloom

# List all collections
show collections

# View collection structure
db.users.findOne()
```

### Using MongoDB Compass
1. Connect to your MongoDB instance
2. Navigate to the "bill-bloom" database
3. Verify all 4 collections are present

---

## Notes
- Always hash passwords before storing in the `users` collection
- Use ObjectId for all foreign key references
- Maintain referential integrity manually or use application logic
- Consider adding created/updated timestamps to track changes
