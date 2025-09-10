# backend

یک API مدرن Node.js با Express و MongoDB

## نصب و راه‌اندازی

```bash
# نصب dependencies
npm install

# کپی فایل environment
cp .env.example .env

# اجرای سرور در حالت development
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - ثبت‌نام
- `POST /api/v1/auth/login` - ورود

### Users
- `GET /api/v1/users` - دریافت همه کاربران
- `GET /api/v1/users/:id` - دریافت کاربر با ID
- `PUT /api/v1/users/:id` - به‌روزرسانی کاربر
- `DELETE /api/v1/users/:id` - حذف کاربر