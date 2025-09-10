const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB } = require('./src/config/database');

// اتصال به دیتابیس
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const routes = require('./src/routes');
app.use('/api', routes);

// Test route
app.get('/', (req, res) => {
    res.json({
        message: '🚀 سرور Node.js + MySQL کار می‌کند!',
        version: '1.0.0',
        database: 'MySQL',
        endpoints: {
            register: 'POST /api/auth/register',
            login: 'POST /api/auth/login'
        }
    });
});
const PORT = process.env.PORT || 8000;

app.listen(PORT,'0.0.0.0', () => {
    console.log(`setver is runnung on port ${PORT} `);
    
});