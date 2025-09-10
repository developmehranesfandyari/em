const fs = require('fs');
const path = require('path');

// نام پروژه
const PROJECT_NAME = process.argv[2] || 'my-backend';

console.log('🚀 شروع ایجاد پروژه MySQL Backend...');
console.log(`📝 نام پروژه: ${PROJECT_NAME}`);

// تست اولیه
if (fs.existsSync(PROJECT_NAME)) {
    console.log('⚠️  فولدر با این نام وجود دارد. آیا می‌خواهید ادامه دهید؟');
}

try {
    // ایجاد فولدر اصلی
    if (!fs.existsSync(PROJECT_NAME)) {
        fs.mkdirSync(PROJECT_NAME);
        console.log(`✅ فولدر ${PROJECT_NAME} ایجاد شد`);
    }

    // ایجاد فولدرهای فرعی
    const folders = [
        'src',
        'src/config',
        'src/controllers', 
        'src/middleware',
        'src/models',
        'src/routes',
        'src/utils'
    ];

    folders.forEach(folder => {
        const folderPath = path.join(PROJECT_NAME, folder);
        if (!fs.existsSync(folderPath)) {
            fs.mkdirSync(folderPath, { recursive: true });
            console.log(`📁 ${folder}`);
        }
    });

    // ایجاد package.json
    const packageJson = {
        "name": PROJECT_NAME,
        "version": "1.0.0",
        "description": "Node.js Backend API with MySQL",
        "main": "server.js",
        "scripts": {
            "start": "node server.js",
            "dev": "nodemon server.js"
        },
        "dependencies": {
            "express": "^4.18.2",
            "mysql2": "^3.6.0",
            "sequelize": "^6.32.1",
            "bcryptjs": "^2.4.3",
            "jsonwebtoken": "^9.0.2",
            "dotenv": "^16.3.1",
            "cors": "^2.8.5"
        },
        "devDependencies": {
            "nodemon": "^3.0.1",
            "sequelize-cli": "^6.6.1"
        }
    };

    fs.writeFileSync(
        path.join(PROJECT_NAME, 'package.json'), 
        JSON.stringify(packageJson, null, 2)
    );
    console.log('📄 package.json');

    // ایجاد .env
    const envContent = `NODE_ENV=development
PORT=8000

# MySQL Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=${PROJECT_NAME}_db
DB_USER=root
DB_PASS=

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-here-change-this-in-production`;

    fs.writeFileSync(path.join(PROJECT_NAME, '.env'), envContent);
    console.log('📄 .env');

    // ایجاد src/config/database.js
    const databaseConfig = `const { Sequelize } = require('sequelize');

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
        
        // جداول رو بساز اگه وجود نداشته باشه
        await sequelize.sync();
        console.log('✅ جداول بررسی شد');
    } catch (error) {
        console.error('❌ خطا در اتصال به MySQL:', error);
        process.exit(1);
    }
};

module.exports = { sequelize, connectDB };`;

    fs.writeFileSync(path.join(PROJECT_NAME, 'src/config/database.js'), databaseConfig);
    console.log('📄 src/config/database.js');

    // ایجاد src/models/User.js
    const userModel = `const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [2, 50]
        }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [6, 100]
        }
    },
    role: {
        type: DataTypes.ENUM('user', 'admin'),
        defaultValue: 'user'
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    timestamps: true, // createdAt, updatedAt
    tableName: 'users'
});

// Hash password before creating
User.beforeCreate(async (user) => {
    if (user.password) {
        user.password = await bcrypt.hash(user.password, 12);
    }
});

// Hash password before updating
User.beforeUpdate(async (user) => {
    if (user.changed('password')) {
        user.password = await bcrypt.hash(user.password, 12);
    }
});

// Instance method برای مقایسه password
User.prototype.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = User;`;

    fs.writeFileSync(path.join(PROJECT_NAME, 'src/models/User.js'), userModel);
    console.log('📄 src/models/User.js');

    // ایجاد src/controllers/authController.js
    const authController = `const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Generate JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

// Register User
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'این ایمیل قبلاً ثبت شده است'
            });
        }

        // Create user
        const user = await User.create({
            name,
            email,
            password
        });

        // Generate token
        const token = generateToken(user.id);

        res.status(201).json({
            success: true,
            message: 'کاربر با موفقیت ثبت شد',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('خطا در ثبت‌نام:', error);
        res.status(500).json({
            success: false,
            message: 'خطا در سرور',
            error: error.message
        });
    }
};

// Login User
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if email and password exist
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'ایمیل و رمز عبور اجباری است'
            });
        }

        // Find user
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'ایمیل یا رمز عبور اشتباه است'
            });
        }

        // Check password
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'ایمیل یا رمز عبور اشتباه است'
            });
        }

        // Generate token
        const token = generateToken(user.id);

        res.status(200).json({
            success: true,
            message: 'ورود موفقیت‌آمیز',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('خطا در ورود:', error);
        res.status(500).json({
            success: false,
            message: 'خطا در سرور',
            error: error.message
        });
    }
};

// Get Profile
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: { exclude: ['password'] }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'کاربر یافت نشد'
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        console.error('خطا در دریافت پروفایل:', error);
        res.status(500).json({
            success: false,
            message: 'خطا در سرور',
            error: error.message
        });
    }
};`;

    fs.writeFileSync(path.join(PROJECT_NAME, 'src/controllers/authController.js'), authController);
    console.log('📄 src/controllers/authController.js');

    // ایجاد src/middleware/auth.js
    const authMiddleware = `const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Get user from the token
            req.user = await User.findByPk(decoded.id, {
                attributes: { exclude: ['password'] }
            });

            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: 'کاربر یافت نشد'
                });
            }

            next();
        } catch (error) {
            console.error('خطا در احراز هویت:', error);
            return res.status(401).json({
                success: false,
                message: 'احراز هویت ناموفق'
            });
        }
    }

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'احراز هویت ناموفق، توکن یافت نشد'
        });
    }
};

module.exports = { protect };`;

    fs.writeFileSync(path.join(PROJECT_NAME, 'src/middleware/auth.js'), authMiddleware);
    console.log('📄 src/middleware/auth.js');

    // ایجاد src/routes/authRoutes.js
    const authRoutes = `const express = require('express');
const { register, login, getProfile } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes  
router.get('/profile', protect, getProfile);

module.exports = router;`;

    fs.writeFileSync(path.join(PROJECT_NAME, 'src/routes/authRoutes.js'), authRoutes);
    console.log('📄 src/routes/authRoutes.js');

    // ایجاد src/routes/index.js
    const indexRoutes = `const express = require('express');
const authRoutes = require('./authRoutes');

const router = express.Router();

// Auth routes
router.use('/auth', authRoutes);

module.exports = router;`;

    fs.writeFileSync(path.join(PROJECT_NAME, 'src/routes/index.js'), indexRoutes);
    console.log('📄 src/routes/index.js');

    // ایجاد server.js
    const serverJs = `const express = require('express');
const cors = require('cors');
const { connectDB } = require('./src/config/database');
const routes = require('./src/routes');
require('dotenv').config();

// اتصال به دیتابیس
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', routes);

// Test route
app.get('/', (req, res) => {
    res.json({
        message: '🚀 سرور Node.js + MySQL کار می‌کند!',
        version: '1.0.0',
        database: 'MySQL',
        endpoints: {
            register: 'POST /api/auth/register',
            login: 'POST /api/auth/login',
            profile: 'GET /api/auth/profile (با token)'
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'خطا در سرور',
        error: process.env.NODE_ENV === 'development' ? err.message : 'خطای داخلی سرور'
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'صفحه یافت نشد'
    });
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(\`🚀 سرور روی پورت \${PORT} در حال اجرا\`);
    console.log(\`🌐 http://localhost:\${PORT}\`);
    console.log(\`📊 phpMyAdmin: http://localhost/phpmyadmin\`);
});`;

    fs.writeFileSync(path.join(PROJECT_NAME, 'server.js'), serverJs);
    console.log('📄 server.js');

    // ایجاد .gitignore
    const gitignore = `node_modules/
.env
.DS_Store
logs/
*.log
dist/
build/`;

    fs.writeFileSync(path.join(PROJECT_NAME, '.gitignore'), gitignore);
    console.log('📄 .gitignore');

    // ایجاد README.md
    const readme = `# ${PROJECT_NAME}

## Backend API با Node.js + MySQL

### 🚀 نصب و راه‌اندازی

1. **وارد فولدر پروژه شوید:**
\`\`\`bash
cd ${PROJECT_NAME}
\`\`\`

2. **Dependencies نصب کنید:**
\`\`\`bash
npm install
\`\`\`

3. **XAMPP راه‌اندازی کنید:**
   - XAMPP Control Panel باز کنید
   - Apache و MySQL را Start کنید
   - به phpMyAdmin بروید: http://localhost/phpmyadmin
   - دیتابیس \`${PROJECT_NAME}_db\` بسازید

4. **فایل .env را کانفیگ کنید:**
   - DB_PASS را تنظیم کنید (اگر نیاز هست)
   - JWT_SECRET را تغییر دهید

5. **سرور را اجرا کنید:**
\`\`\`bash
npm run dev
\`\`\`

### 📡 API Endpoints

#### Auth Routes
- **POST** \`/api/auth/register\` - ثبت‌نام
- **POST** \`/api/auth/login\` - ورود
- **GET** \`/api/auth/profile\` - پروفایل (نیاز به token)

### 🧪 تست API

#### ثبت‌نام:
\`\`\`json
POST /api/auth/register
{
    "name": "علی احمدی",
    "email": "ali@example.com",
    "password": "123456"
}
\`\`\`

#### ورود:
\`\`\`json
POST /api/auth/login
{
    "email": "ali@example.com",
    "password": "123456"
}
\`\`\`

#### پروفایل:
\`\`\`
GET /api/auth/profile
Authorization: Bearer YOUR_TOKEN_HERE
\`\`\`

### 🛠 تکنولوژی‌ها

- **Node.js** - Runtime
- **Express.js** - Web Framework
- **MySQL** - Database
- **Sequelize** - ORM
- **JWT** - Authentication
- **bcryptjs** - Password Hashing

### 🌐 URL ها

- **API Server**: http://localhost:8000
- **phpMyAdmin**: http://localhost/phpmyadmin`;

    fs.writeFileSync(path.join(PROJECT_NAME, 'README.md'), readme);
    console.log('📄 README.md');

    // پیام موفقیت
    console.log('\n✅ پروژه MySQL Backend با موفقیت ایجاد شد!');
    console.log('\n📋 مراحل بعدی:');
    console.log(`   cd ${PROJECT_NAME}`);
    console.log('   npm install');
    console.log('   # XAMPP باز کنید و MySQL را Start کنید');
    console.log(`   # دیتابیس ${PROJECT_NAME}_db بسازید`);
    console.log('   npm run dev');
    console.log('\n🌐 http://localhost:8000');
    console.log('📊 http://localhost/phpmyadmin');

} catch (error) {
    console.error('❌ خطا:', error.message);
}