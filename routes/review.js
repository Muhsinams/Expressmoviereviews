const express = require("express");
const router = express.Router();

const reviewController = require("../controllers/reviewController");
const authMiddleware = require("../middleware/authMiddleware");

// Public
router.get("/movie/:movieId", reviewController.getReviewsByMovie);

// Protected
router.post("/", authMiddleware, reviewController.addReview);
router.put("/:id", authMiddleware, reviewController.updateReview);
router.delete("/:id", authMiddleware, reviewController.deleteReview);

module.exports = router;