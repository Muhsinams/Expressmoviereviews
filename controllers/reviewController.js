const Review = require("../models/Review");
const Movie = require("../models/Movie");

// ADD REVIEW (Protected)
exports.addReview = async (req, res) => {
  try {
    const { movieId, rating, text } = req.body;

    // Check movie exists
    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    // One review per user per movie
    const existingReview = await Review.findOne({
      user: req.user.userId,
      movie: movieId,
    });

    if (existingReview) {
      return res.status(400).json({ error: "You already reviewed this movie" });
    }

    const review = new Review({
      rating,
      text,
      user: req.user.userId,
      movie: movieId,
    });

    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
};

// UPDATE REVIEW (Protected – Owner only)
exports.updateReview = async (req, res) => {
  try {
    const { rating, text } = req.body;
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ error: "Review not found" });
    }

    // Ownership check
    if (review.user.toString() !== req.user.userId) {
      return res.status(403).json({ error: "You can only edit your own reviews" });
    }

    review.rating = rating ?? review.rating;
    review.text = text ?? review.text;

    await review.save();
    res.json(review);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
};

// DELETE REVIEW (Protected – Owner only)
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ error: "Review not found" });
    }

    // Ownership check
    if (review.user.toString() !== req.user.userId) {
      return res.status(403).json({ error: "You can only delete your own reviews" });
    }

    await review.deleteOne();
    res.json({ message: "Review deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
};

// GET ALL REVIEWS FOR A MOVIE (Public)
exports.getReviewsByMovie = async (req, res) => {
  try {
    const reviews = await Review.find({ movie: req.params.movieId })
      .populate("user", "name email");

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
};