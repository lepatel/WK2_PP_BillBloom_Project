/**
 * MongoDB Collection Schemas for bill-bloom database
 * Define structure and validation rules for all collections
 */

const schemas = {
  users: {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["username", "email", "password"],
        properties: {
          _id: { bsonType: "objectId" },
          username: {
            bsonType: "string",
            description: "Unique identifier for the user"
          },
          email: {
            bsonType: "string",
            description: "User's email address"
          },
          password: {
            bsonType: "string",
            description: "User's password (should be hashed)"
          },
          createdAt: {
            bsonType: "date",
            description: "Account creation timestamp"
          }
        }
      }
    }
  },

  groups: {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["name", "members", "createdBy"],
        properties: {
          _id: { bsonType: "objectId" },
          name: {
            bsonType: "string",
            description: "Name of the group"
          },
          members: {
            bsonType: "array",
            items: { bsonType: "objectId" },
            description: "List of user IDs belonging to the group"
          },
          createdBy: {
            bsonType: "objectId",
            description: "The user ID who created the group"
          },
          createdAt: {
            bsonType: "date",
            description: "Group creation timestamp"
          }
        }
      }
    }
  },

  expenses: {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["description", "amount", "paidBy", "participants", "category", "type", "date"],
        properties: {
          _id: { bsonType: "objectId" },
          description: {
            bsonType: "string",
            description: "Short description of the expense"
          },
          amount: {
            bsonType: "double",
            description: "Total amount of the expense"
          },
          paidBy: {
            bsonType: "objectId",
            description: "The user ID who paid for the expense"
          },
          participants: {
            bsonType: "array",
            items: { bsonType: "objectId" },
            description: "List of user IDs who are part of the expense"
          },
          category: {
            bsonType: "string",
            description: "Category of the expense (e.g., 'Food', 'Travel', 'Entertainment')"
          },
          type: {
            enum: ["group", "personal"],
            description: "Type of expense: 'group' or 'personal'"
          },
          groupId: {
            bsonType: "objectId",
            description: "ID of the group (only for group expenses)"
          },
          date: {
            bsonType: "date",
            description: "Date the expense occurred"
          },
          createdAt: {
            bsonType: "date",
            description: "Expense record creation timestamp"
          }
        }
      }
    }
  },

  settlements: {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["fromUser", "toUser", "amount", "groupId"],
        properties: {
          _id: { bsonType: "objectId" },
          fromUser: {
            bsonType: "objectId",
            description: "The user ID who owes the amount"
          },
          toUser: {
            bsonType: "objectId",
            description: "The user ID who is owed the amount"
          },
          amount: {
            bsonType: "double",
            description: "Amount of money settled"
          },
          groupId: {
            bsonType: "objectId",
            description: "ID of the group the settlement belongs to"
          },
          createdAt: {
            bsonType: "date",
            description: "Settlement record creation timestamp"
          }
        }
      }
    }
  }
};

module.exports = schemas;
