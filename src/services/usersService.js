const User = require("../models/User");

async function getAllUsers() {
  return User.find().select("-password");
}

async function getUserById(id) {
  return User.findById(id).select("-password");
}

module.exports = {
  getAllUsers,
  getUserById
};
