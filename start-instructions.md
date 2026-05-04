# 🚀 EnergyDrop - Complete Setup Guide

## How to Run the Application

### Step 1: Start the Backend Server

Open a terminal/command prompt and run:

```
bash
cd backend
node server.js
```

You should see:
```
✅ Database Connected
✅ WhatsApp is connected and ready to send OTPs!
🚀 Server on port 5003
```

### Step 2: Connect WhatsApp (For Real OTP)

1. Open browser and go to: `http://127.0.0.1:5003/whatsapp-connect.html`
2. You will see a QR code
3. Open WhatsApp on your phone
4. Go to Settings > Linked Devices > Link a Device
5. Scan the QR code
6. Once connected, you will see "تم ربط واتساب بنجاح!" message
7. Now you can send real OTPs via WhatsApp!

### Step 3: Open the Application

In your browser, go to:
- **Main Site**: `http://127.0.0.1:5003/`
- **Registration**: `http://127.0.0.1:5003/register.html`
- **Vendor Registration**: `http://127.0.0.1:5003/vendor-register.html`
- **Admin Dashboard**: `http://127.0.0.1:5003/admin-login.html`

## Features Working:

### ✅ User Registration with OTP
- Register at `/register.html`
- Choose Email or WhatsApp for OTP
- Verify with 6-digit code (unified LTR interface)
- Auto-login after verification

### ✅ Password Reset with OTP
- Use `/forgot-password.html` or `/forgot-password-new.html`
- Choose Email or WhatsApp method
- Receive real OTP code
- Reset password

### ✅ Vendor Registration
- Register at `/vendor-register.html`
- Admin approval required before login

### ✅ Admin Dashboard
- Login at `/admin-login.html`
- Manage users, vendors, orders
- View statistics and reports

## API Endpoints (All Connected):

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Register with OTP |
| `/api/auth/verify-registration` | POST | Verify OTP |
| `/api/auth/resend-verification` | POST | Resend OTP |
| `/api/auth/login` | POST | User login |
| `/api/auth/forgot-password` | POST | Send reset OTP |
| `/api/auth/verify-reset-otp` | POST | Verify reset OTP |
| `/api/auth/reset-password` | POST | Reset password |
| `/api/vendor/register` | POST | Vendor registration |
| `/api/vendor/login` | POST | Vendor login |
| `/api/orders` | GET/POST | Orders |
| `/api/admin/*` | * | Admin functions |
| `/api/whatsapp/qr` | GET | WhatsApp QR |
| `/api/whatsapp/qr-image` | GET | WhatsApp QR as image |
| `/api/whatsapp/status` | GET | WhatsApp status |

## Troubleshooting:

**WhatsApp QR code not showing?**
1. Make sure server is running: `node server.js`
2. Check console for errors
3. Go to `/whatsapp-connect.html` and click refresh

**WhatsApp not sending OTPs?**
1. Go to `/whatsapp-connect.html`
2. Make sure WhatsApp is linked (shows "تم ربط واتساب بنجاح!")
3. Check server console for errors
4. Make sure phone number is in international format (962...)

**Can't connect to server?**
1. Make sure no other program uses port 5003
2. Restart the backend: `node server.js`

**MongoDB connection error?**
1. Check your internet connection
2. Verify MongoDB Atlas credentials in `.env` file
