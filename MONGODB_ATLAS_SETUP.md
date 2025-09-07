# MongoDB Atlas Setup Guide

## Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/atlas
2. Click "Try Free" or "Sign In" if you already have an account
3. Create a new account or log in with existing credentials

## Step 2: Create a New Cluster
1. After logging in, click "Create a New Cluster" or "Build a Database"
2. Choose the **FREE** tier (M0 Sandbox)
3. Select your preferred cloud provider and region (closest to your location)
4. Give your cluster a name (e.g., "school-payment-cluster")
5. Click "Create Cluster"

## Step 3: Set Up Database Access
1. In the left sidebar, click "Database Access" under Security
2. Click "Add New Database User"
3. Choose "Password" authentication method
4. Create a username and strong password (save these for later!)
5. Under "Database User Privileges", select "Read and write to any database"
6. Click "Add User"

## Step 4: Set Up Network Access
1. In the left sidebar, click "Network Access" under Security
2. Click "Add IP Address"
3. For development, you can click "Allow Access from Anywhere" (0.0.0.0/0)
   - For production, add only your specific IP addresses
4. Click "Confirm"

## Step 5: Get Connection String
1. Go back to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Select "Node.js" as the driver and latest version
5. Copy the connection string - it will look like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/<dbname>?retryWrites=true&w=majority
   ```

## Step 6: Update Your Application
Replace the placeholders in the connection string:
- `<username>`: Your database username
- `<password>`: Your database password  
- `<dbname>`: Your database name (e.g., "school_payment_db")

Example final connection string:
```
mongodb+srv://schooluser:mypassword123@school-payment-cluster.abc123.mongodb.net/school_payment_db?retryWrites=true&w=majority
```

## Important Notes:
- Never commit your real connection string to version control
- Use environment variables for sensitive data
- The M0 Free tier has some limitations but is perfect for development
- Your cluster will pause after 7 days of inactivity (free tier)
