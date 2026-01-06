const Movie = require("../models/Movie");
const Review = require("../models/Review");

// GET /api/movies (Public)
exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
};

// GET /api/movies/:id (Public)
exports.getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    // fetch reviews related to this movie
    const reviews = await Review.find({ movie: movie._id })
      .populate("user", "email");

    res.json({
      ...movie.toObject(),
      reviews
    });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
};

// POST /api/movies (Protected)
exports.createMovie = async (req, res) => {
  try {
    const { title, description, releaseDate, genre } = req.body;

    const movie = new Movie({
      title,
      description,
      releaseDate,
      genre
    });

    await movie.save();
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
};