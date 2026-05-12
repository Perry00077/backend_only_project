const express = require("express");
const { getDashboardStats } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(protect);
router.use(authorizeRoles("admin"));
router.get("/dashboard", getDashboardStats);

module.exports = router;
