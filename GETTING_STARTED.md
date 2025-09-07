# Getting Started Guide

## School Payment and Dashboard Application

### 🚀 Quick Installation

#### For Windows Users:
1. Double-click `install.bat` to install all dependencies
2. Configure your environment variables (see step 3 below)
3. Double-click `start.bat` to run both servers

#### For Linux/Mac Users:
1. Run `chmod +x install.sh && ./install.sh` to install dependencies
2. Configure your environment variables (see step 3 below)  
3. Run `chmod +x start.sh && ./start.sh` to run both servers

### 🔧 Configuration

#### Step 1: MongoDB Atlas Setup
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Whitelist your IP address

#### Step 2: Update Backend Environment
Edit `backend/.env`:
```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/school-payment-db
JWT_SECRET=your-very-secure-secret-key-here
```

#### Step 3: Create Test User
After starting the servers:
1. Go to http://localhost:3000
2. Click "Register" to create an account
3. Login with your credentials

### 📋 Default Credentials (for testing)
- Payment Gateway API Key: Already configured
- School ID: `65b0e6293e9f76a9694d84b4`
- Trustee ID: `65b0e552dd31950a9b41c5ba`

### 🧪 Testing the Application

#### 1. Create a Payment
- Go to "Create Payment" in the dashboard
- Fill in the form with test data
- Click "Create Payment"

#### 2. Simulate Webhook (using Postman)
```bash
POST http://localhost:3001/api/webhook
Content-Type: application/json

{
  "status": 200,
  "order_info": {
    "order_id": "YOUR_ORDER_ID",
    "order_amount": 2000,
    "transaction_amount": 2200,
    "gateway": "PhonePe",
    "bank_reference": "YESBNK222",
    "status": "success",
    "payment_mode": "upi",
    "payemnt_details": "success@ybl",
    "Payment_message": "payment success",
    "payment_time": "2025-09-07T08:14:21.945+00:00",
    "error_message": "NA"
  }
}
```

#### 3. View Transactions
- Go to "Transactions" to see all payments
- Use filters to search by status, school, etc.
- Check transaction details

### 🔍 Troubleshooting

#### Common Issues:

1. **Port Already in Use**
   - Backend (3001): `netstat -ano | findstr :3001` (Windows) or `lsof -i :3001` (Mac/Linux)
   - Frontend (3000): `netstat -ano | findstr :3000` (Windows) or `lsof -i :3000` (Mac/Linux)

2. **MongoDB Connection Error**
   - Check your connection string
   - Verify IP whitelist in MongoDB Atlas
   - Ensure network connectivity

3. **JWT Errors**
   - Make sure JWT_SECRET is set in .env
   - Check if token is being sent in requests

4. **Dependencies Issues**
   - Delete `node_modules` and run `npm install` again
   - Clear npm cache: `npm cache clean --force`

### 📱 Postman Collection

Import this collection for easy API testing:

```json
{
  "info": {
    "name": "School Payment API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "header": [{"key": "Content-Type", "value": "application/json"}],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"username\": \"testuser\",\n  \"email\": \"test@example.com\",\n  \"password\": \"password123\"\n}"
            },
            "url": "{{baseUrl}}/auth/register"
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [{"key": "Content-Type", "value": "application/json"}],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"username\": \"testuser\",\n  \"password\": \"password123\"\n}"
            },
            "url": "{{baseUrl}}/auth/login"
          }
        }
      ]
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:3001/api"
    }
  ]
}
```

### 📚 Next Steps

1. **Customize the Application**
   - Add your school branding
   - Customize payment forms
   - Add new features

2. **Deploy to Production**
   - Set up hosting (Heroku, AWS, etc.)
   - Configure production database
   - Set up CI/CD pipeline

3. **Add Features**
   - Email notifications
   - PDF receipts
   - Advanced reporting
   - Mobile app

### 🆘 Need Help?

- Check the main README.md for detailed documentation
- Review the API documentation in backend/README.md
- Create an issue on GitHub
- Contact the development team

### 🎯 Key Features to Test

✅ User registration and login
✅ Create payments
✅ View transaction lists
✅ Filter and search transactions
✅ Process webhooks
✅ Check transaction status
✅ Dark mode toggle
✅ Responsive design

Happy coding! 🚀
