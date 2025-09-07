# 🚀 MongoDB Atlas Connection Instructions

## Quick Setup Steps:

### 1. **Get Your MongoDB Atlas Connection String**
Follow the guide in `MONGODB_ATLAS_SETUP.md` to:
- Create a free MongoDB Atlas account
- Set up a cluster
- Create a database user
- Configure network access
- Get your connection string

### 2. **Update Your Environment File**
Once you have your MongoDB Atlas connection string, update your `.env` file:

```bash
# Replace the current MONGODB_URI with your Atlas connection string
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/school_payment_db?retryWrites=true&w=majority
```

**Example:**
```bash
MONGODB_URI=mongodb+srv://schooluser:mypassword123@school-payment-cluster.abc123.mongodb.net/school_payment_db?retryWrites=true&w=majority
```

### 3. **Test Your Connection**
Run the connection test script to verify everything works:

```bash
cd backend
npm run test:mongodb
```

If successful, you'll see:
```
✅ Successfully connected to MongoDB Atlas!
✅ Successfully created test document!
✅ Test document cleaned up!
✅ MongoDB Atlas connection test completed successfully!
```

### 4. **Start Your Application**
Once the connection test passes, start your application:

```bash
npm run start:dev
```

## 🔧 Troubleshooting

### Common Issues:

**❌ Authentication Failed**
- Check your username and password in the connection string
- Ensure the database user has proper permissions

**❌ Network Error/Timeout**
- Check your IP address is whitelisted in MongoDB Atlas Network Access
- For development, you can allow access from anywhere (0.0.0.0/0)

**❌ ENOTFOUND Error**
- Check your cluster name in the connection string
- Ensure your cluster is active and running

**❌ SSL/TLS Errors**
- Ensure your connection string includes `?retryWrites=true&w=majority`
- Your Node.js version should support modern TLS

## 🔒 Security Best Practices

1. **Never commit real credentials to Git**
   - Use the `.env` file for your real connection string
   - The `.env` file is already in `.gitignore`

2. **Use strong passwords**
   - Generate a secure password for your database user
   - Avoid using common words or patterns

3. **Restrict network access in production**
   - For production, only allow specific IP addresses
   - Never use 0.0.0.0/0 in production

4. **Use environment-specific databases**
   - Use different database names for development, staging, and production
   - Example: `school_payment_db_dev`, `school_payment_db_prod`

## 📊 Database Collections

Once connected, your application will automatically create these collections:
- `users` - User accounts and authentication
- `orders` - Payment orders
- `orderstatuses` - Payment status tracking
- `webhooklogs` - Webhook event logs

## 🎯 Next Steps

After successful connection:
1. Start the backend server: `npm run start:dev`
2. Start the frontend: `cd ../frontend && npm run dev`
3. Test the full application stack
4. Begin testing payment flows
