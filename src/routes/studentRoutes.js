const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

// ---------------------------------------------------
// COMPLEX AGGREGATION ROUTES
// ---------------------------------------------------

// 1. Student Performance (Total, %, Grade)
router.get("/performance", studentController.getStudentPerformance);

// 2. Section Analysis
router.get("/section-analysis", studentController.getSectionAnalysis);

// 3. Subject Toppers
router.get("/toppers", studentController.getSubjectToppers);

module.exports = router;
