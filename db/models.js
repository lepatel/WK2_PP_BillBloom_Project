/**
 * Example Data Models and Common Operations
 * Shows CRUD operations for each collection
 */

const { ObjectId } = require("mongodb");
const { getCollections } = require("./connection");

// ============= USERS COLLECTION =============

const usersModel = {
  async create(userData) {
    const { users } = getCollections();
    return await users.insertOne({
      username: userData.username,
      email: userData.email,
      password: userData.password, // Should be hashed with bcrypt
      createdAt: new Date()
    });
  },

  async findById(userId) {
    const { users } = getCollections();
    return await users.findOne({ _id: new ObjectId(userId) });
  },

  async findByUsername(username) {
    const { users } = getCollections();
    return await users.findOne({ username });
  },

  async findByEmail(email) {
    const { users } = getCollections();
    return await users.findOne({ email });
  }
};

// ============= GROUPS COLLECTION =============

const groupsModel = {
  async create(groupData) {
    const { groups } = getCollections();
    return await groups.insertOne({
      name: groupData.name,
      members: [new ObjectId(groupData.createdBy)],
      createdBy: new ObjectId(groupData.createdBy),
      createdAt: new Date()
    });
  },

  async findById(groupId) {
    const { groups } = getCollections();
    return await groups.findOne({ _id: new ObjectId(groupId) });
  },

  async addMember(groupId, userId) {
    const { groups } = getCollections();
    return await groups.updateOne(
      { _id: new ObjectId(groupId) },
      { $push: { members: new ObjectId(userId) } }
    );
  },

  async removeMember(groupId, userId) {
    const { groups } = getCollections();
    return await groups.updateOne(
      { _id: new ObjectId(groupId) },
      { $pull: { members: new ObjectId(userId) } }
    );
  },

  async getGroupsByUser(userId) {
    const { groups } = getCollections();
    return await groups
      .find({ members: new ObjectId(userId) })
      .toArray();
  }
};

// ============= EXPENSES COLLECTION =============

const expensesModel = {
  async create(expenseData) {
    const { expenses } = getCollections();
    return await expenses.insertOne({
      description: expenseData.description,
      amount: expenseData.amount,
      paidBy: new ObjectId(expenseData.paidBy),
      participants: expenseData.participants.map(id => new ObjectId(id)),
      category: expenseData.category,
      type: expenseData.type,
      groupId: expenseData.groupId ? new ObjectId(expenseData.groupId) : null,
      date: expenseData.date || new Date(),
      createdAt: new Date()
    });
  },

  async findById(expenseId) {
    const { expenses } = getCollections();
    return await expenses.findOne({ _id: new ObjectId(expenseId) });
  },

  async getExpensesByGroup(groupId) {
    const { expenses } = getCollections();
    return await expenses
      .find({ groupId: new ObjectId(groupId) })
      .sort({ date: -1 })
      .toArray();
  },

  async getExpensesByUser(userId) {
    const { expenses } = getCollections();
    return await expenses
      .find({
        $or: [
          { paidBy: new ObjectId(userId) },
          { participants: new ObjectId(userId) }
        ]
      })
      .sort({ date: -1 })
      .toArray();
  },

  async deleteExpense(expenseId) {
    const { expenses } = getCollections();
    return await expenses.deleteOne({ _id: new ObjectId(expenseId) });
  }
};

// ============= SETTLEMENTS COLLECTION =============

const settlementsModel = {
  async create(settlementData) {
    const { settlements } = getCollections();
    return await settlements.insertOne({
      fromUser: new ObjectId(settlementData.fromUser),
      toUser: new ObjectId(settlementData.toUser),
      amount: settlementData.amount,
      groupId: new ObjectId(settlementData.groupId),
      createdAt: new Date()
    });
  },

  async findById(settlementId) {
    const { settlements } = getCollections();
    return await settlements.findOne({ _id: new ObjectId(settlementId) });
  },

  async getSettlementsByGroup(groupId) {
    const { settlements } = getCollections();
    return await settlements
      .find({ groupId: new ObjectId(groupId) })
      .toArray();
  },

  async getSettlementsByUser(userId) {
    const { settlements } = getCollections();
    return await settlements
      .find({
        $or: [
          { fromUser: new ObjectId(userId) },
          { toUser: new ObjectId(userId) }
        ]
      })
      .toArray();
  },

  async deleteSettlement(settlementId) {
    const { settlements } = getCollections();
    return await settlements.deleteOne({ _id: new ObjectId(settlementId) });
  }
};

module.exports = {
  usersModel,
  groupsModel,
  expensesModel,
  settlementsModel
};
