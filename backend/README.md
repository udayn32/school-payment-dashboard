# School Payment and Dashboard Backend

A NestJS microservice for managing school payments and transactions with MongoDB Atlas integration.

## Features

- 🔐 JWT Authentication
- 💳 Payment Gateway Integration
- 🔄 Webhook Processing
- 📊 Transaction Management
- 🗃️ MongoDB Atlas Database
- 📝 Data Validation
- 🔍 Pagination & Sorting
- 📋 Comprehensive API Documentation

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Copy `.env.example` to `.env` and configure:
   ```env
   NODE_ENV=development
   PORT=3001
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school-payment-db
   JWT_SECRET=your-secret-key-here
   JWT_EXPIRES_IN=24h
   PG_KEY=edvtest01
   API_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   SCHOOL_ID=65b0e6293e9f76a9694d84b4
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start the application**
   ```bash
   # Development
   npm run start:dev

   # Production
   npm run build
   npm run start:prod
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Payment Management
- `POST /api/payment/create-payment` - Create new payment
- `GET /api/payment/status/:customOrderId` - Get payment status

### Transaction Management
- `GET /api/transactions` - Get all transactions (paginated)
- `GET /api/transactions/school/:schoolId` - Get school transactions
- `GET /api/transaction-status/:customOrderId` - Check transaction status

### Webhook
- `POST /api/webhook` - Process payment webhooks

## Database Schemas

### 1. User Schema
```typescript
{
  username: string (unique)
  email: string (unique)
  password: string (hashed)
  role: string (default: 'user')
  timestamps: true
}
```

### 2. Order Schema
```typescript
{
  _id: ObjectId
  school_id: ObjectId
  trustee_id: ObjectId
  student_info: {
    name: string
    id: string
    email: string
  }
  gateway_name: string
  custom_order_id: string (unique)
  order_amount: number
  timestamps: true
}
```

### 3. Order Status Schema
```typescript
{
  collect_id: ObjectId (ref: Order)
  order_amount: number
  transaction_amount: number
  payment_mode: string
  payment_details: string
  bank_reference: string
  payment_message: string
  status: enum ['pending', 'success', 'failed', 'cancelled']
  error_message: string
  payment_time: Date
  gateway: string
  timestamps: true
}
```

### 4. Webhook Log Schema
```typescript
{
  order_id: string
  status_code: number
  payload: object
  processed: boolean
  error_message: string
  webhook_time: Date
  timestamps: true
}
```

## API Usage Examples

### 1. User Registration
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 2. User Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

### 3. Create Payment
```bash
curl -X POST http://localhost:3001/api/payment/create-payment \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <jwt-token>" \
  -d '{
    "school_id": "65b0e6293e9f76a9694d84b4",
    "trustee_id": "65b0e552dd31950a9b41c5ba",
    "student_info": {
      "name": "John Doe",
      "id": "STU001",
      "email": "john@example.com"
    },
    "gateway_name": "PhonePe",
    "order_amount": 2000,
    "custom_order_id": "ORDER_001"
  }'
```

### 4. Get All Transactions
```bash
curl -X GET "http://localhost:3001/api/transactions?page=1&limit=10&sort=createdAt&order=desc" \
  -H "Authorization: Bearer <jwt-token>"
```

### 5. Process Webhook
```bash
curl -X POST http://localhost:3001/api/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "status": 200,
    "order_info": {
      "order_id": "ORDER_001",
      "order_amount": 2000,
      "transaction_amount": 2200,
      "gateway": "PhonePe",
      "bank_reference": "YESBNK222",
      "status": "success",
      "payment_mode": "upi",
      "payemnt_details": "success@ybl",
      "Payment_message": "payment success",
      "payment_time": "2025-04-23T08:14:21.945+00:00",
      "error_message": "NA"
    }
  }'
```

## Query Parameters

### Transactions Endpoint
- `page` - Page number (default: 1)
- `limit` - Records per page (default: 10)
- `sort` - Sort field (default: 'createdAt')
- `order` - Sort order: 'asc' or 'desc' (default: 'desc')

## Payment Gateway Integration

The application integrates with payment gateways using JWT-signed payloads:

1. **Create Payment Request**
   - Accepts payment details from frontend
   - Creates order and initial status in database
   - Generates JWT token with payment payload
   - Returns payment URL for user redirection

2. **Webhook Processing**
   - Receives payment status updates
   - Updates order status in database
   - Logs all webhook events for audit

## Error Handling

All endpoints implement comprehensive error handling:
- Input validation using class-validator
- Database error handling
- JWT authentication errors
- Custom error responses with meaningful messages

## Security Features

- JWT Authentication for all protected routes
- Password hashing with bcrypt
- Input validation and sanitization
- CORS configuration
- Environment variable management

## Testing

Run tests:
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Development Scripts

```bash
npm run start:dev    # Start development server
npm run build        # Build for production
npm run format       # Format code with Prettier
npm run lint         # Lint code with ESLint
npm run test:watch   # Run tests in watch mode
```

## Deployment

### Using Docker
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "run", "start:prod"]
```

### Environment Variables for Production
Make sure to set all required environment variables in your hosting platform.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.
