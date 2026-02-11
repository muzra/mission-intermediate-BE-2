const Movie = require("../models/movieModel");

exports.getAllMovies = async (req, res) => {
  try {
    const data = await Movie.getAll();
    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMovieById = async (req, res) => {
  try {
    const data = await Movie.getById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Movie tidak ditemukan"
      });
    }

    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createMovie = async (req, res) => {
  try {
    await Movie.create(req.body);
    res.status(201).json({
      success: true,
      message: "Movie berhasil ditambahkan"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateMovie = async (req, res) => {
  try {
    await Movie.update(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: "Movie berhasil diupdate"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteMovie = async (req, res) => {
  try {
    await Movie.delete(req.params.id);
    res.status(200).json({
      success: true,
      message: "Movie berhasil dihapus"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
