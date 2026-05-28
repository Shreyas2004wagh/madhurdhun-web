import * as Song from '../models/songModel.js';

/**
 * @desc    Get all songs
 * @route   GET /api/songs
 * @access  Public
 */
export const getAllSongs = async (req, res, next) => {
  try {
    const songs = await Song.findMany();
    res.status(200).json(songs);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get song by ID
 * @route   GET /api/songs/:id
 * @access  Public
 */
export const getSongById = async (req, res, next) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) {
      res.status(404);
      throw new Error(`Song not found with id ${req.params.id}`);
    }
    res.status(200).json(song);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new song
 * @route   POST /api/songs
 * @access  Public
 */
export const createSong = async (req, res, next) => {
  try {
    const { title, artist, album, duration } = req.body;

    // Simple validation
    if (!title || !artist) {
      res.status(400);
      throw new Error('Please provide both title and artist');
    }

    const newSong = await Song.create({ title, artist, album, duration });
    res.status(201).json(newSong);
  } catch (error) {
    next(error);
  }
};
