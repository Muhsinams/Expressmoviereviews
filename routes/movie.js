const express = require("express");
const router = express.Router();

const movieController = require("../controllers/movieController");
const authMiddleware = require("../middleware/authMiddleware");

// Public routes
router.get("/", movieController.getAllMovies);
router.get("/:id", movieController.getMovieById);

// Protected route
router.post("/", authMiddleware, movieController.createMovie);

module.exports = router;