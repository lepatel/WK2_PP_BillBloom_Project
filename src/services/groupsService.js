const mongoose = require("mongoose");
const Group = require("../models/Group");
const User = require("../models/User");
const Expense = require("../models/Expense");

function buildError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function createGroup(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw buildError(400, "Invalid request body");
  }

  // Accept either "members" or "memberIds" as the field name
  const { name, createdBy } = payload;
  const members = payload.members || payload.memberIds || [];

  // Validate name
  if (!name || typeof name !== "string" || !name.trim()) {
    throw buildError(400, "name is required and must be a non-empty string");
  }

  // Validate createdBy
  if (!createdBy) {
    throw buildError(400, "createdBy (user ID) is required");
  }
  if (!isValidObjectId(createdBy)) {
    throw buildError(400, "createdBy must be a valid user ID");
  }

  // Validate members array
  if (!Array.isArray(members)) {
    throw buildError(400, "members must be an array of user IDs");
  }

  const invalidIds = members.filter(id => !isValidObjectId(id));
  if (invalidIds.length > 0) {
    throw buildError(400, `Invalid user ID(s) in members: ${invalidIds.join(", ")}`);
  }

  // Merge createdBy into members, deduplicate
  const uniqueMembers = Array.from(new Set([createdBy, ...members]));

  // Enforce minimum 2 members
  if (uniqueMembers.length < 2) {
    throw buildError(400, "Group must have at least 2 members (createdBy + at least 1 other member)");
  }

  // Verify all member user IDs actually exist in DB
  const existingUsers = await User.find({ _id: { $in: uniqueMembers } }).select("_id");
  if (existingUsers.length !== uniqueMembers.length) {
    throw buildError(404, "One or more member user IDs do not exist");
  }

  return Group.create({
    name: name.trim(),
    createdBy,
    members: uniqueMembers
  });
}

async function getAllGroups() {
  return Group.find()
    .populate("createdBy", "username email")
    .populate("members", "username email")
    .sort({ createdAt: -1 });
}

async function getGroupById(id) {
  if (!isValidObjectId(id)) {
    throw buildError(400, "Invalid group ID format");
  }

  const group = await Group.findById(id)
    .populate("createdBy", "username email")
    .populate("members", "username email");

  if (!group) return null;

  const expenses = await Expense.find({ groupId: id })
    .populate("paidBy", "username email")
    .populate("participants", "username email")
    .sort({ date: -1 });

  return { ...group.toObject(), expenses };
}

async function updateGroup(id, payload) {
  if (!isValidObjectId(id)) {
    throw buildError(400, "Invalid group ID format");
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw buildError(400, "Invalid request body");
  }

  const { name, members } = payload;
  const updateData = {};

  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      throw buildError(400, "name must be a non-empty string");
    }
    updateData.name = name.trim();
  }

  if (members !== undefined) {
    if (!Array.isArray(members)) {
      throw buildError(400, "members must be an array of user IDs");
    }
    const invalidIds = members.filter(mid => !isValidObjectId(mid));
    if (invalidIds.length > 0) {
      throw buildError(400, `Invalid user ID(s) in members: ${invalidIds.join(", ")}`);
    }
    const unique = Array.from(new Set(members));
    if (unique.length < 2) {
      throw buildError(400, "Group must have at least 2 members");
    }
    updateData.members = unique;
  }

  const group = await Group.findByIdAndUpdate(id, updateData, { new: true, runValidators: true })
    .populate("createdBy", "username email")
    .populate("members", "username email");

  if (!group) {
    throw buildError(404, "Group not found");
  }
  return group;
}

async function deleteGroup(id) {
  if (!isValidObjectId(id)) {
    throw buildError(400, "Invalid group ID format");
  }
  const group = await Group.findByIdAndDelete(id);
  if (!group) {
    throw buildError(404, "Group not found");
  }
  return group;
}

async function getGroupExpenses(id) {
  if (!isValidObjectId(id)) {
    throw buildError(400, "Invalid group ID format");
  }

  const group = await Group.findById(id).select("_id name");
  if (!group) {
    throw buildError(404, "Group not found");
  }

  return Expense.find({ groupId: id })
    .populate("paidBy", "username email")
    .populate("participants", "username email")
    .sort({ date: -1 });
}

module.exports = {
  createGroup,
  getAllGroups,
  getGroupById,
  getGroupExpenses,
  updateGroup,
  deleteGroup
};
