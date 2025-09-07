# 🔗 MongoDB Atlas Connection String Template

## When you get your connection string from Atlas, it will look like this:

```
mongodb+srv://<username>:<password>@school-payment-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

## Example with your likely cluster name:
```
mongodb+srv://schooluser:YOUR_PASSWORD@school-payment-cluster.xxxxx.mongodb.net/school_payment_db?retryWrites=true&w=majority
```

## ⚠️ IMPORTANT: Save Your Credentials

When you create the database user, save these details:
- **Username**: [Write it down]
- **Password**: [Copy and save this immediately]
- **Cluster Name**: school-payment-cluster

## Next Steps After Getting Connection String:

1. Copy your full connection string from Atlas
2. Replace the placeholders with your actual values
3. Update your .env file with the real connection string
4. Test the connection

## Security Notes:
✅ Your IP (103.249.196.138) is already whitelisted
✅ Database user will have atlasAdmin permissions
✅ Connection will use SSL/TLS encryption
