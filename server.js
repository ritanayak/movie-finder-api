import 'dotenv/config'
import express from 'express';
import movieRoutes from './routes/movieRoutes.js';

const app = express()

app.use(express.json())

// mount movie routes
app.use('/api', movieRoutes)

const PORT = 3001

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})