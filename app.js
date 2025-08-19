const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors');

require('dotenv').config();

const app = express();

const authroute = require('./routes/auth')

// Configure CORS properly
app.use(cors({
    origin: true, // Allow all origins for development
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Body parsing middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Request logging middleware (optional - can be removed in production)
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});


const PORT = process.env.PORT || 8080;

async function dbConnection() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connected to DB");
    } catch (error) {
        console.error("Failed to connect to DB:", error);
    }
}

dbConnection();


app.get('/', (req, res) => {
    res.send('Root route');
})


app.use('/auth', authroute);







// Only listen when not in serverless environment
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`App is listening on port ${PORT}`);
    });
}

// Export the Express app for Vercel
module.exports = app;