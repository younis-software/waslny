# EnergyDrop - Gas and Water Delivery Platform

منصة توصيل الغاز والماء - EnergyDrop

## 🚀 التشغيل المحلي (Local Development)

### متطلبات النظام
- Node.js (الإصدار 16 أو أحدث)
- MongoDB (محلي أو MongoDB Atlas)
- npm أو yarn

### خطوات التشغيل

1. **تثبيت التبعيات:**
   ```bash
   cd backend
   npm install
   ```

2. **إعداد متغيرات البيئة:**
   أنشئ ملف `.env` في مجلد `backend`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/EnergyDrop
   JWT_SECRET=your_secret_key_here
   PORT=5000

   # للإيميل (اختياري)
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password

   # للرسائل النصية (اختياري)
   TWILIO_SID=your_twilio_sid
   TWILIO_AUTH_TOKEN=your_auth_token
   TWILIO_PHONE_NUMBER=your_twilio_number
   ```

3. **تشغيل السيرفر:**
   ```bash
   cd backend
   npm run dev
   ```

4. **فتح الواجهة الأمامية:**
   افتح ملف `http.www.Frontend/Gas/index.html` في المتصفح

## 🌐 الاستضافة العالمية (Global Hosting)

### 1. قاعدة البيانات - MongoDB Atlas
1. أنشئ حساب على [MongoDB Atlas](https://www.mongodb.com/atlas)
2. أنشئ cluster جديد
3. أضف IP الخاص بك إلى Whitelist (أو 0.0.0.0/0 للسماح من أي مكان)
4. احصل على connection string وأضفه إلى `MONGO_URI` في متغيرات البيئة

### 2. السيرفر الخلفي (Backend) - Render
1. ارفع كود الـ backend على GitHub
2. أنشئ حساب على [Render](https://render.com)
3. أنشئ Web Service جديد
4. اربط المستودع من GitHub
5. أضف متغيرات البيئة في إعدادات Render
6. اضغط Deploy

### 3. الواجهة الأمامية (Frontend) - Vercel أو Netlify
1. ارفع ملفات الـ frontend على GitHub
2. أنشئ حساب على [Vercel](https://vercel.com) أو [Netlify](https://netlify.com)
3. اربط المستودع واضغط Deploy

**مهم:** بعد الاستضافة، غيّر رابط API في ملفات الـ frontend من `http://localhost:5000` إلى رابط السيرفر الجديد.

## 📋 المشاكل المحلولة

✅ **مشكلة السيرفر (Server Error):** تم إصلاح مسارات التسجيل والدخول
✅ **مشكلة زر التأكيد:** تم إصلاح CSS للنوافذ المنبثقة
✅ **اتصال قاعدة البيانات:** يعمل محلياً ومع MongoDB Atlas

## 🧪 الاختبار

### اختبار الـ API
```bash
# تسجيل حساب جديد
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","phoneNumber":"123456789","password":"password123"}'

# تسجيل الدخول
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## 📞 الدعم

لأي استفسارات أو مشاكل، يرجى التواصل مع فريق التطوير.
