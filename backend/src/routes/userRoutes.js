const express = require("express");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// @desc    Get logged in user
// @route   GET /api/v1/me
// @access  Private
router.get("/me", auth, (req, res) => {
  res.status(200).json({
    success: true,
    data: req.user,
  });
});

module.exports = router;

