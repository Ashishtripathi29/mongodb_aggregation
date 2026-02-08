const express = require("express");
const router = express.Router();
const eKartController = require("../controllers/eKartController");

// 1. Basic Matching and Projection
router.get("/match-project", eKartController.getMatchProject);

// 2. Revenue by Category
router.get("/revenue-by-category", eKartController.getRevenueByCategory);

// 3. Lookups (Orders with Users)
router.get("/orders-with-users", eKartController.getOrdersWithUsers);

// 4. Unwind and Complex Grouping (Top Spenders)
router.get("/top-spenders", eKartController.getTopSpenders);


module.exports = router;
