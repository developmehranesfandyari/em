const User = require('../models/User');
const jwt = require('jsonwebtoken');

// تولید توکن JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

// ثبت‌نام کاربر جدید
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        // اعتبارسنجی ورودی
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'نام، ایمیل و رمز عبور اجباری است'
            });
        }

        // چک کردن وجود کاربر با این ایمیل
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'این ایمیل قبلاً ثبت شده است'
            });
        }

        // ایجاد کاربر جدید
        const user = await User.create({
            name,
            email,
            password
        });

        // تولید توکن
        const token = generateToken(user.id);

        res.status(201).json({
            success: true,
            message: 'کاربر با موفقیت ثبت شد',
            token,
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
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

// ورود کاربر
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // چک کردن وجود ایمیل و رمز عبور
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'ایمیل و رمز عبور اجباری است'
            });
        }

        // پیدا کردن کاربر
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'ایمیل یا رمز عبور اشتباه است'
            });
        }

        // چک کردن رمز عبور
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'ایمیل یا رمز عبور اشتباه است'
            });
        }

        // تولید توکن
        const token = generateToken(user.id);

        res.status(200).json({
            success: true,
            message: 'ورود موفقیت‌آمیز',
            token,
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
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

// میدل‌ویر محافظت از Route ها
exports.protect = async (req, res, next) => {
    try {
        // گرفتن توکن از header
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'شما مجاز به دسترسی نیستید - توکن ارسال نشده'
            });
        }

        // تأیید توکن
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // چک کردن وجود کاربر
        const currentUser = await User.findByPk(decoded.id);

        if (!currentUser) {
            return res.status(401).json({
                success: false,
                message: 'کاربر متعلق به این توکن دیگر وجود ندارد'
            });
        }

        // اضافه کردن کاربر به request
        req.user = currentUser;
        next();

    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                success: false,
                message: 'توکن نامعتبر است'
            });
        }
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'توکن منقضی شده است'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'خطا در احراز هویت'
        });
    }
};

// محدود کردن دسترسی بر اساس نقش کاربر
exports.restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'شما مجوز انجام این عملیات را ندارید'
            });
        }
        next();
    };
};

// دریافت اطلاعات کاربر جاری (API /me)
exports.getMe = async (req, res) => {
    try {
        const user = req.user; // از protect middleware میاد

        res.status(200).json({
            success: true,
            message: 'اطلاعات کاربر با موفقیت دریافت شد',
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    createdAt: user.createdAt,
                    updatedAt: user.updatedAt
                }
            }
        });
        
    } catch (error) {
        console.error('خطا در دریافت اطلاعات کاربر:', error);
        res.status(500).json({
            success: false,
            message: 'خطا در دریافت اطلاعات کاربر'
        });
    }
};

// آپدیت اطلاعات کاربر جاری
exports.updateMe = async (req, res) => {
    try {
        const { name } = req.body;
        const userId = req.user.id;

        // اعتبارسنجی
        if (!name) {
            return res.status(400).json({
                success: false,
                message: 'نام اجباری است'
            });
        }

        // آپدیت کاربر
        const user = await User.findByPk(userId);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'کاربر یافت نشد'
            });
        }

        user.name = name;
        await user.save();

        res.status(200).json({
            success: true,
            message: 'اطلاعات کاربر با موفقیت آپدیت شد',
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            }
        });
        
    } catch (error) {
        console.error('خطا در آپدیت اطلاعات کاربر:', error);
        res.status(500).json({
            success: false,
            message: 'خطا در آپدیت اطلاعات کاربر'
        });
    }
};

// تغییر رمز عبور
exports.changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword, confirmPassword } = req.body;
        const userId = req.user.id;

        // اعتبارسنجی
        if (!currentPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'رمز عبور فعلی، رمز عبور جدید و تأیید رمز عبور اجباری است'
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'رمز عبور جدید و تأیید آن یکسان نیستند'
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'رمز عبور باید حداقل ۶ کاراکتر باشد'
            });
        }

        // پیدا کردن کاربر
        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'کاربر یافت نشد'
            });
        }

        // چک کردن رمز عبور فعلی
        const isCurrentPasswordValid = await user.comparePassword(currentPassword);
        if (!isCurrentPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'رمز عبور فعلی اشتباه است'
            });
        }

        // آپدیت رمز عبور
        user.password = newPassword;
        await user.save();

        // تولید توکن جدید
        const token = generateToken(user.id);

        res.status(200).json({
            success: true,
            message: 'رمز عبور با موفقیت تغییر کرد',
            token,
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            }
        });

    } catch (error) {
        console.error('خطا در تغییر رمز عبور:', error);
        res.status(500).json({
            success: false,
            message: 'خطا در تغییر رمز عبور'
        });
    }
};

// خروج از حساب کاربری
exports.logout = async (req, res) => {
    try {
        // در سمت کلاینت باید توکن حذف بشه
        res.status(200).json({
            success: true,
            message: 'با موفقیت خارج شدید'
        });
    } catch (error) {
        console.error('خطا در خروج:', error);
        res.status(500).json({
            success: false,
            message: 'خطا در خروج'
        });
    }
};

// بازیابی رمز عبور (فقط ساختار - نیاز به email service)
exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'ایمیل اجباری است'
            });
        }

        const user = await User.findOne({ where: { email } });
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'کاربری با این ایمیل یافت نشد'
            });
        }

        // اینجا باید کد بازیابی تولید کنی و ایمیل بفرستی
        // فعلاً فقط پیغام موفقیت برمیگردونیم
        
        res.status(200).json({
            success: true,
            message: 'لینک بازیابی رمز عبور به ایمیل شما ارسال شد'
        });

    } catch (error) {
        console.error('خطا در بازیابی رمز عبور:', error);
        res.status(500).json({
            success: false,
            message: 'خطا در بازیابی رمز عبور'
        });
    }
};