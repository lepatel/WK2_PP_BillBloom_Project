const mongoose = require("mongoose");
const Settlement = require("../models/Settlement");
const User = require("../models/User");
const Group = require("../models/Group");

function buildError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function createSettlement(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw buildError(400, "Invalid request body");
  }

  const { fromUser, toUser, amount, groupId } = payload;

  if (!fromUser) throw buildError(400, "fromUser is required");
  if (!isValidObjectId(fromUser)) throw buildError(400, "fromUser must be a valid user ID");

  if (!toUser) throw buildError(400, "toUser is required");
  if (!isValidObjectId(toUser)) throw buildError(400, "toUser must be a valid user ID");

  if (fromUser === toUser) throw buildError(400, "fromUser and toUser cannot be the same person");

  if (amount === undefined || amount === null) throw buildError(400, "amount is required");
  if (typeof amount !== "number" || amount <= 0) throw buildError(400, "amount must be a positive number");

  if (!groupId) throw buildError(400, "groupId is required");
  if (!isValidObjectId(groupId)) throw buildError(400, "groupId must be a valid group ID");

  // Verify all referenced documents exist
  const [from, to, group] = await Promise.all([
    User.findById(fromUser).select("_id"),
    User.findById(toUser).select("_id"),
    Group.findById(groupId).select("_id members")
  ]);

  if (!from) throw buildError(404, "fromUser does not exist");
  if (!to) throw buildError(404, "toUser does not exist");
  if (!group) throw buildError(404, "Group not found");

  // Both users must be members of the group
  const memberStrings = group.members.map(m => m.toString());
  if (!memberStrings.includes(fromUser)) throw buildError(400, "fromUser is not a member of this group");
  if (!memberStrings.includes(toUser)) throw buildError(400, "toUser is not a member of this group");

  return Settlement.create({ fromUser, toUser, amount, groupId });
}

async function getAllSettlements() {
  return Settlement.find()
    .populate("fromUser", "username email")
    .populate("toUser", "username email")
    .populate("groupId", "name")
    .sort({ createdAt: -1 });
}

async function getSettlementById(id) {
  return Settlement.findById(id)
    .populate("fromUser", "username email")
    .populate("toUser", "username email")
    .populate("groupId", "name");
}

async function getSettlementsByGroup(groupId) {
  if (!isValidObjectId(groupId)) {
    throw buildError(400, "Invalid group ID format");
  }
  const group = await Group.findById(groupId).select("_id");
  if (!group) {
    throw buildError(404, "Group not found");
  }
  return Settlement.find({ groupId })
    .populate("fromUser", "username email")
    .populate("toUser", "username email")
    .populate("groupId", "name")
    .sort({ createdAt: -1 });
}

module.exports = {
  createSettlement,
  getAllSettlements,
  getSettlementById,
  getSettlementsByGroup
};
