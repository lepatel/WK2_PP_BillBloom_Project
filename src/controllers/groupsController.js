const groupsService = require("../services/groupsService");

async function createGroup(req, res, next) {
  try {
    const group = await groupsService.createGroup(req.body);
    res.status(201).json(group);
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

async function getGroups(req, res, next) {
  try {
    const groups = await groupsService.getAllGroups();
    res.status(200).json(groups);
  } catch (error) {
    next(error);
  }
}

async function getGroup(req, res, next) {
  try {
    const group = await groupsService.getGroupById(req.params.id);
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }
    res.status(200).json(group);
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

async function updateGroup(req, res, next) {
  try {
    const group = await groupsService.updateGroup(req.params.id, req.body);
    res.status(200).json(group);
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

async function deleteGroup(req, res, next) {
  try {
    await groupsService.deleteGroup(req.params.id);
    res.status(200).json({ message: "Group deleted successfully" });
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

async function getGroupExpenses(req, res, next) {
  try {
    const expenses = await groupsService.getGroupExpenses(req.params.id);
    res.status(200).json(expenses);
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

module.exports = {
  createGroup,
  getGroups,
  getGroup,
  getGroupExpenses,
  updateGroup,
  deleteGroup
};
