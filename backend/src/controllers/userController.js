const User = require('../models/User');

// دریافت اطلاعات کاربر جاری
exports.getMe = async (req, res) => {
    try {
        const user = req.user; // از protect middleware میاد

        res.status(200).json({
            success: true,
            message: 'اطلاعات کاربر با موفقیت دریافت شد',
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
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

// آپدیت اطلاعات کاربر
exports.updateMe = async (req, res) => {
    try {
        const { name } = req.body;
        const userId = req.user.id;

        // آپدیت کاربر
        const user = await User.findByPk(userId);
        
        if (name) user.name = name;
        
        await user.save();

        res.status(200).json({
            success: true,
            message: 'اطلاعات کاربر با موفقیت آپدیت شد',
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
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