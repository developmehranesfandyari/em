const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const rateLimit = require('express-rate-limit');
const routes = require('./routes');
const globalErrorHandler = require('./middleware/errorHandler');

const app = express();

// Global Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(mongoSanitize());
app.use(xss());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'تعداد درخواست‌های شما از حد مجاز گذشته'
});
app.use('/api', limiter);

// Routes
app.use('/api/v1', routes);

// Test route
app.get('/', (req, res) => {
    res.json({
        message: 'سرور Node.js با موفقیت در حال اجرا است! 🚀',
        version: '1.0.0'
    });
});

// Handle undefined routes
app.all('*', (req, res, next) => {
    res.status(404).json({
        success: false,
        message: `مسیر ${req.originalUrl} یافت نشد`
    });
});

app.use(globalErrorHandler);

module.exports = app;