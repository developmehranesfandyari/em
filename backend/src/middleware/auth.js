const User = require('../models/User');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// دریافت اطلاعات کاربر جاری
exports.getMe = catchAsync(async (req, res, next) => {
    const user = req.user; // از middleware میاد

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
});

// آپدیت اطلاعات کاربر جاری
exports.updateMe = catchAsync(async (req, res, next) => {
    // اگه کاربر پسورد بفرسته خطا بده
    if (req.body.password || req.body.passwordConfirm) {
        return next(new AppError('این آدرس برای تغییر رمز عبور نیست', 400));
    }

    // فیلدهای مجاز برای آپدیت
    const allowedFields = ['name', 'email'];
    const filteredBody = {};
    
    Object.keys(req.body).forEach(el => {
        if (allowedFields.includes(el)) filteredBody[el] = req.body[el];
    });

    // آپدیت کاربر
    const updatedUser = await User.findByIdAndUpdate(req.user.id, filteredBody, {
        new: true,
        runValidators: true
    });

    res.status(200).json({
        success: true,
        message: 'اطلاعات کاربر با موفقیت آپدیت شد',
        data: {
            user: {
                id: updatedUser.id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role
            }
        }
    });
});

// تغییر رمز عبور
exports.updatePassword = catchAsync(async (req, res, next) => {
    // دریافت کاربر از دیتابیس
    const user = await User.findById(req.user.id).select('+password');

    // چک کردن رمز عبور فعلی
    if (!(await user.correctPassword(req.body.passwordCurrent, user.password))) {
        return next(new AppError('رمز عبور فعلی اشتباه است', 401));
    }

    // آپدیت رمز عبور
    user.password = req.body.password;
    user.passwordConfirm = req.body.passwordConfirm;
    await user.save();

    // ارسال JWT جدید
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    });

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
});

// حذف حساب کاربری
exports.deleteMe = catchAsync(async (req, res, next) => {
    await User.findByIdAndUpdate(req.user.id, { active: false });

    res.status(204).json({
        success: true,
        message: 'حساب کاربری با موفقیت حذف شد',
        data: null
    });
});