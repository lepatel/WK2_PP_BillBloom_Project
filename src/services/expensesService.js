const mongoose = require("mongoose");
const Expense = require("../models/Expense");
const Group = require("../models/Group");
const User = require("../models/User");

function buildError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function createExpense(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw buildError(400, "Invalid request body");
  }

  const { amount, description, paidBy, type, groupId, participants = [], date } = payload;
  const category = payload.category || payload.Category || "General";

  // --- Required field checks ---
  if (amount === undefined || amount === null) {
    throw buildError(400, "amount is required");
  }
  if (typeof amount !== "number" || amount <= 0) {
    throw buildError(400, "amount must be a positive number");
  }
  if (!description || typeof description !== "string" || !description.trim()) {
    throw buildError(400, "description is required and must be a non-empty string");
  }
  if (!paidBy) {
    throw buildError(400, "paidBy (user ID) is required");
  }
  if (!isValidObjectId(paidBy)) {
    throw buildError(400, "paidBy must be a valid user ID");
  }
  if (!type || ![ "group", "personal" ].includes(type)) {
    throw buildError(400, "type must be either 'group' or 'personal'");
  }

  // --- Validate paidBy user exists ---
  const payer = await User.findById(paidBy).select("_id");
  if (!payer) {
    throw buildError(404, "paidBy user does not exist");
  }

  // --- Group expense validations ---
  if (type === "group") {
    if (!groupId) {
      throw buildError(400, "groupId is required for group expenses");
    }
    if (!isValidObjectId(groupId)) {
      throw buildError(400, "groupId must be a valid group ID");
    }

    const group = await Group.findById(groupId).select("_id members");
    if (!group) {
      throw buildError(404, "Group not found");
    }

    if (!Array.isArray(participants) || participants.length < 2) {
      throw buildError(400, "Group expense must be split between 2 or more participants");
    }

    const invalidIds = participants.filter(id => !isValidObjectId(id));
    if (invalidIds.length > 0) {
      throw buildError(400, `Invalid participant user ID(s): ${invalidIds.join(", ")}`);
    }

    // All participants must be members of the group
    const groupMemberStrings = group.members.map(m => m.toString());
    const nonMembers = participants.filter(id => !groupMemberStrings.includes(id));
    if (nonMembers.length > 0) {
      throw buildError(400, `Participant(s) ${nonMembers.join(", ")} are not members of this group`);
    }

    // paidBy must also be a group member
    if (!groupMemberStrings.includes(paidBy)) {
      throw buildError(400, "paidBy user is not a member of this group");
    }
  }

  // --- Personal expense validations ---
  if (type === "personal") {
    if (groupId) {
      throw buildError(400, "groupId should not be provided for personal expenses");
    }
    if (participants.length > 0) {
      throw buildError(400, "participants should not be provided for personal expenses");
    }
  }

  const expenseData = {
    amount,
    description: description.trim(),
    category: typeof category === "string" ? category.trim() : "General",
    paidBy,
    type,
    groupId: type === "group" ? groupId : null,
    participants: type === "group" ? Array.from(new Set(participants)) : [],
    date: date ? new Date(date) : new Date()
  };

  if (isNaN(expenseData.date.getTime())) {
    throw buildError(400, "date must be a valid ISO date string");
  }

  return Expense.create(expenseData);
}

async function getAllExpenses() {
  return Expense.find()
    .populate("paidBy", "username email")
    .populate("participants", "username email")
    .populate("groupId", "name")
    .sort({ createdAt: -1 });
}

async function getExpenseById(id) {
  if (!isValidObjectId(id)) {
    throw buildError(400, "Invalid expense ID format");
  }
  return Expense.findById(id)
    .populate("paidBy", "username email")
    .populate("participants", "username email")
    .populate("groupId", "name");
}

async function getExpensesByGroup(groupId) {
  if (!isValidObjectId(groupId)) {
    throw buildError(400, "Invalid group ID format");
  }
  const group = await Group.findById(groupId).select("_id");
  if (!group) {
    throw buildError(404, "Group not found");
  }
  return Expense.find({ type: "group", groupId })
    .populate("paidBy", "username email")
    .populate("participants", "username email")
    .populate("groupId", "name")
    .sort({ date: -1 });
}

async function getPersonalExpensesByUser(userId) {
  if (!isValidObjectId(userId)) {
    throw buildError(400, "Invalid user ID format");
  }
  const user = await User.findById(userId).select("_id");
  if (!user) {
    throw buildError(404, "User not found");
  }
  return Expense.find({ type: "personal", paidBy: userId })
    .populate("paidBy", "username email")
    .sort({ date: -1 });
}

async function deleteExpense(id) {
  if (!isValidObjectId(id)) {
    throw buildError(400, "Invalid expense ID format");
  }
  const expense = await Expense.findByIdAndDelete(id);
  if (!expense) {
    throw buildError(404, "Expense not found");
  }
  return expense;
}

module.exports = {
  createExpense,
  getAllExpenses,
  getExpenseById,
  getExpensesByGroup,
  getPersonalExpensesByUser,
  deleteExpense
};
