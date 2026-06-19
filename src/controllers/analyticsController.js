const analyticsService = require("../services/analyticsService");

async function getDashboard(req, res, next) {
  try {
    const [expenseSummary, settlementSummary] = await Promise.all([
      analyticsService.getExpenseCategorySummary(),
      analyticsService.getSettlementSummary()
    ]);

    res.status(200).json({
      expenseSummary,
      settlementSummary
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getDashboard
};
