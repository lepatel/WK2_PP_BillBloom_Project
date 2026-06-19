const express = require("express");
const settlementsController = require("../controllers/settlementsController");

const router = express.Router();

// POST   /api/settlements                     - create a settlement
router.post("/", settlementsController.createSettlement);

// GET    /api/settlements                     - fetch all settlements
router.get("/", settlementsController.getSettlements);

// GET    /api/settlements/group/:groupId       - fetch settlements for a group
router.get("/group/:groupId", settlementsController.getGroupSettlements);

// GET    /api/settlements/:id                 - fetch settlement by ID
router.get("/:id", settlementsController.getSettlement);

module.exports = router;
