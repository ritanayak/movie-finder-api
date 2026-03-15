import express from 'express';
import { searchMovies, getMovieDetails } from '../controllers/movieController.js'
const router = express.Router()


// search movies
router.get('/search', searchMovies)

// get movie details
router.get('/movies/:id', getMovieDetails)


export default router;