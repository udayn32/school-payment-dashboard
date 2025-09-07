# 🚀 Deployment Guide

This guide will help you deploy the School Payment Dashboard to various cloud platforms.

## 📋 Prerequisites

1. **GitHub Account** - For code repository
2. **MongoDB Atlas Account** - For database
3. **Netlify/Vercel Account** - For frontend hosting
4. **Railway/Render Account** - For backend hosting

## 🔧 Step-by-Step Deployment

### 1. Prepare Your Repository

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/school-payment-dashboard.git
   git push -u origin main
   ```

### 2. Deploy Backend (Railway)

1. **Go to [Railway.app](https://railway.app)**
2. **Connect your GitHub repository**
3. **Select the backend folder**
4. **Set environment variables**:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_super_secret_jwt_key
   PORT=3001
   NODE_ENV=production
   ```
5. **Deploy and get your backend URL**

### 3. Deploy Frontend (Netlify)

1. **Go to [Netlify.com](https://netlify.com)**
2. **Connect your GitHub repository**
3. **Configure build settings**:
   - Build command: `cd frontend && npm install && npm run build`
   - Publish directory: `frontend/dist`
4. **Set environment variables**:
   ```
   VITE_API_URL=https://your-backend-url.railway.app/api
   ```
5. **Deploy and get your frontend URL**

### Alternative: Deploy Frontend (Vercel)

1. **Go to [Vercel.com](https://vercel.com)**
2. **Import your GitHub repository**
3. **Configure project settings**:
   - Framework Preset: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Set environment variables**:
   ```
   VITE_API_URL=https://your-backend-url.railway.app/api
   ```

## 🔐 Environment Variables Setup

### Backend Environment Variables
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school_payment_db
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
PORT=3001
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-url.netlify.app
```

### Frontend Environment Variables
```env
VITE_API_URL=https://your-backend-url.railway.app/api
VITE_APP_NAME=School Payment Dashboard
```

## 🌐 Domain Configuration

### Custom Domain (Optional)

1. **For Netlify**:
   - Go to Site settings > Domain management
   - Add custom domain
   - Configure DNS records

2. **For Railway**:
   - Go to your service settings
   - Add custom domain
   - Configure DNS records

## 🔍 Testing Your Deployment

1. **Backend Health Check**:
   ```
   GET https://your-backend-url.railway.app/api
   ```

2. **Frontend Access**:
   ```
   https://your-frontend-url.netlify.app
   ```

3. **Full Integration Test**:
   - Register a new user
   - Login to the dashboard
   - Create a payment
   - Check transaction status

## 🐛 Troubleshooting

### Common Issues:

1. **CORS Errors**:
   - Ensure CORS_ORIGIN is set correctly in backend
   - Check that frontend URL matches CORS settings

2. **Environment Variables**:
   - Verify all required environment variables are set
   - Check for typos in variable names

3. **Build Failures**:
   - Check Node.js version compatibility
   - Verify all dependencies are listed in package.json

4. **Database Connection**:
   - Ensure MongoDB Atlas allows connections from anywhere (0.0.0.0/0)
   - Verify connection string is correct

## 📊 Monitoring

1. **Railway Dashboard**: Monitor backend performance and logs
2. **Netlify Analytics**: Track frontend usage and performance
3. **MongoDB Atlas**: Monitor database performance and usage

## 🔄 CI/CD Pipeline (Optional)

Set up automatic deployments:

1. **GitHub Actions** for automated testing
2. **Netlify/Vercel** auto-deploy on push to main branch
3. **Railway** auto-deploy backend on push

## 🎯 Post-Deployment Checklist

- [ ] Backend is accessible and returns health check
- [ ] Frontend loads without errors
- [ ] User registration/login works
- [ ] Dashboard displays correctly
- [ ] Payment creation functions
- [ ] Transaction status lookup works
- [ ] Mobile responsiveness verified
- [ ] Dark/light mode toggle works
- [ ] All API endpoints respond correctly

## 📝 Updating Your Deployment

1. **Make changes locally**
2. **Test thoroughly**
3. **Commit and push to GitHub**
4. **Automatic deployment will trigger**
5. **Verify changes in production**

---

🎉 **Congratulations!** Your School Payment Dashboard is now live!
