/**
 * Mock Data for Development (When MongoDB is unavailable)
 * Use this for testing without live MongoDB connection
 */

const mockData = {
  users: [
    {
      _id: "user_001",
      username: "john_doe",
      email: "john@example.com",
      password: "hashed_password_123",
      createdAt: new Date("2026-05-01")
    },
    {
      _id: "user_002",
      username: "jane_smith",
      email: "jane@example.com",
      password: "hashed_password_456",
      createdAt: new Date("2026-05-02")
    },
    {
      _id: "user_003",
      username: "mike_johnson",
      email: "mike@example.com",
      password: "hashed_password_789",
      createdAt: new Date("2026-05-03")
    },
    {
      _id: "user_004",
      username: "sarah_williams",
      email: "sarah@example.com",
      password: "hashed_password_000",
      createdAt: new Date("2026-05-04")
    }
  ],

  groups: [
    {
      _id: "group_001",
      name: "Trip to NYC",
      members: ["user_001", "user_002", "user_003"],
      createdBy: "user_001",
      createdAt: new Date("2026-05-10")
    },
    {
      _id: "group_002",
      name: "College Friends",
      members: ["user_002", "user_003", "user_004"],
      createdBy: "user_002",
      createdAt: new Date("2026-05-11")
    }
  ],

  expenses: [
    // Trip to NYC - 4 expenses
    {
      _id: "expense_001",
      description: "Hotel Booking",
      amount: 450,
      paidBy: "user_001",
      participants: ["user_001", "user_002", "user_003"],
      category: "Accommodation",
      type: "group",
      groupId: "group_001",
      date: new Date("2026-06-05"),
      createdAt: new Date("2026-06-05")
    },
    {
      _id: "expense_002",
      description: "Restaurant Dinner",
      amount: 120,
      paidBy: "user_002",
      participants: ["user_001", "user_002", "user_003"],
      category: "Food",
      type: "group",
      groupId: "group_001",
      date: new Date("2026-06-06"),
      createdAt: new Date("2026-06-06")
    },
    {
      _id: "expense_003",
      description: "Taxi & Transport",
      amount: 85,
      paidBy: "user_003",
      participants: ["user_001", "user_002", "user_003"],
      category: "Travel",
      type: "group",
      groupId: "group_001",
      date: new Date("2026-06-07"),
      createdAt: new Date("2026-06-07")
    },
    {
      _id: "expense_004",
      description: "Museum & Activities",
      amount: 150,
      paidBy: "user_001",
      participants: ["user_001", "user_002", "user_003"],
      category: "Entertainment",
      type: "group",
      groupId: "group_001",
      date: new Date("2026-06-08"),
      createdAt: new Date("2026-06-08")
    },
    // College Friends - 4 expenses
    {
      _id: "expense_005",
      description: "Dinner at Italian Restaurant",
      amount: 95,
      paidBy: "user_002",
      participants: ["user_002", "user_003", "user_004"],
      category: "Food",
      type: "group",
      groupId: "group_002",
      date: new Date("2026-06-01"),
      createdAt: new Date("2026-06-01")
    },
    {
      _id: "expense_006",
      description: "Movie Night & Popcorn",
      amount: 45,
      paidBy: "user_003",
      participants: ["user_002", "user_003", "user_004"],
      category: "Entertainment",
      type: "group",
      groupId: "group_002",
      date: new Date("2026-06-02"),
      createdAt: new Date("2026-06-02")
    },
    {
      _id: "expense_007",
      description: "Bar & Drinks",
      amount: 80,
      paidBy: "user_004",
      participants: ["user_002", "user_003", "user_004"],
      category: "Drinks",
      type: "group",
      groupId: "group_002",
      date: new Date("2026-06-03"),
      createdAt: new Date("2026-06-03")
    },
    {
      _id: "expense_008",
      description: "Sunday Brunch",
      amount: 105,
      paidBy: "user_002",
      participants: ["user_002", "user_003", "user_004"],
      category: "Food",
      type: "group",
      groupId: "group_002",
      date: new Date("2026-06-04"),
      createdAt: new Date("2026-06-04")
    },
    // Personal expenses
    {
      _id: "expense_009",
      description: "Grocery Shopping",
      amount: 45,
      paidBy: "user_001",
      participants: ["user_001"],
      category: "Food",
      type: "personal",
      date: new Date("2026-05-20"),
      createdAt: new Date("2026-05-20")
    },
    {
      _id: "expense_010",
      description: "Gas",
      amount: 50,
      paidBy: "user_001",
      participants: ["user_001"],
      category: "Travel",
      type: "personal",
      date: new Date("2026-05-21"),
      createdAt: new Date("2026-05-21")
    }
  ],

  settlements: [
    {
      _id: "settlement_001",
      fromUser: "user_002",
      toUser: "user_001",
      amount: 150,
      groupId: "group_001",
      createdAt: new Date("2026-06-10")
    },
    {
      _id: "settlement_002",
      fromUser: "user_003",
      toUser: "user_001",
      amount: 150,
      groupId: "group_001",
      createdAt: new Date("2026-06-10")
    },
    {
      _id: "settlement_003",
      fromUser: "user_001",
      toUser: "user_002",
      amount: 40,
      groupId: "group_001",
      createdAt: new Date("2026-06-10")
    },
    {
      _id: "settlement_004",
      fromUser: "user_003",
      toUser: "user_002",
      amount: 40,
      groupId: "group_001",
      createdAt: new Date("2026-06-10")
    }
  ]
};

module.exports = mockData;
