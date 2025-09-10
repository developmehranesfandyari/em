const { Sequelize } = require('sequelize');
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'mysql',
        logging: false, // SQL queries رو نشون نده
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
);
const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ MySQL متصل شد');
        await sequelize.sync();
        console.log('✅ جداول بررسی شد');
    } catch (error) {
        console.error('❌ خطا در اتصال به MySQL:', error);
        process.exit(1);
    }
};

module.exports = { sequelize, connectDB };