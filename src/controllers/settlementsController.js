const settlementsService = require("../services/settlementsService");

async function createSettlement(req, res, next) {
  try {
    const settlement = await settlementsService.createSettlement(req.body);
    res.status(201).json(settlement);
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

async function getSettlements(req, res, next) {
  try {
    const settlements = await settlementsService.getAllSettlements();
    res.status(200).json(settlements);
  } catch (error) {
    next(error);
  }
}

async function getSettlement(req, res, next) {
  try {
    const settlement = await settlementsService.getSettlementById(req.params.id);
    if (!settlement) {
      return res.status(404).json({ message: "Settlement not found" });
    }
    res.status(200).json(settlement);
  } catch (error) {
    next(error);
  }
}

async function getGroupSettlements(req, res, next) {
  try {
    const settlements = await settlementsService.getSettlementsByGroup(req.params.groupId);
    res.status(200).json(settlements);
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

module.exports = {
  createSettlement,
  getSettlements,
  getSettlement,
  getGroupSettlements
};
