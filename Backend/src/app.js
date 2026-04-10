const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

// Middleware
// app.use(cors())
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Server is running 🚀');
});

app.get('/api', (req, res) => {
    res.json({ message: 'Hello from the backend!' });
});

module.exports = app;