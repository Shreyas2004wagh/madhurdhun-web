import express from 'express';
import { getAllSongs, getSongById, createSong } from '../controllers/songController.js';

const router = express.Router();

// Route: /api/songs
router.route('/')
  .get(getAllSongs)
  .post(createSong);

// Route: /api/songs/:id
router.route('/:id')
  .get(getSongById);

export default router;
