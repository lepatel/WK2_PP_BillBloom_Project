const express = require("express");
const groupsController = require("../controllers/groupsController");

const router = express.Router();

// GET    /api/groups          - fetch all groups
router.get("/", groupsController.getGroups);

// POST   /api/groups          - create a new group
router.post("/", groupsController.createGroup);

// GET    /api/groups/:id              - fetch group by ID (includes expenses)
router.get("/:id", groupsController.getGroup);

// GET    /api/groups/:id/expenses     - fetch expenses for a group
router.get("/:id/expenses", groupsController.getGroupExpenses);

// PUT    /api/groups/:id      - update group name / members
router.put("/:id", groupsController.updateGroup);

// DELETE /api/groups/:id      - delete a group
router.delete("/:id", groupsController.deleteGroup);

module.exports = router;
