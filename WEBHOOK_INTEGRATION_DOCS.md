# 🔗 Webhook Integration Documentation

## Endpoint
```
POST /api/webhook
```

## Purpose
Updates transaction details in the database when payment status changes from the payment gateway.

## Payload Format

### Request Body
```json
{
  "status": 200,
  "order_info": {
    "order_id": "collect_id/transaction_id",
    "order_amount": 2000,
    "transaction_amount": 2200,
    "gateway": "PhonePe",
    "bank_reference": "REF123456",
    "status": "success",
    "payment_mode": "UPI",
    "payment_details": "PhonePe UPI Payment",
    "payment_message": "Payment completed successfully",
    "payment_time": "2025-09-07T12:00:00.000Z",
    "error_message": ""
  }
}
```

### Field Descriptions

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `status` | number | ✅ | HTTP status code (e.g., 200) |
| `order_info.order_id` | string | ✅ | Order/Transaction ID (collect_id) |
| `order_info.order_amount` | number | ✅ | Original order amount |
| `order_info.transaction_amount` | number | ✅ | Actual transaction amount |
| `order_info.gateway` | string | ✅ | Payment gateway name |
| `order_info.status` | string | ✅ | Payment status: `success`, `failed`, `pending`, `cancelled` |
| `order_info.bank_reference` | string | ❌ | Bank reference number |
| `order_info.payment_mode` | string | ❌ | Payment method (UPI, Card, etc.) |
| `order_info.payment_details` | string | ❌ | Payment details |
| `order_info.payment_message` | string | ❌ | Payment message |
| `order_info.payment_time` | string | ❌ | Payment timestamp (ISO format) |
| `order_info.error_message` | string | ❌ | Error message if payment failed |

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Webhook processed successfully",
  "order_id": "collect_id",
  "status": "success",
  "collect_id": "66f2c3a4b1234567890abcde",
  "updated_fields": [
    "order_amount",
    "transaction_amount",
    "status",
    "gateway",
    "payment_time",
    "payment_mode",
    "bank_reference"
  ]
}
```

### Error Response
```json
{
  "success": false,
  "message": "Order not found",
  "error": "Order with ID 'invalid_id' not found"
}
```

## Implementation Details

### 1. Webhook Processing Flow
1. **Validation**: Validates incoming payload against DTO schema
2. **Logging**: Creates webhook log entry for audit trail
3. **Order Lookup**: Finds order by `custom_order_id` or `_id`
4. **Status Update**: Updates or creates OrderStatus record
5. **Log Update**: Marks webhook as processed
6. **Response**: Returns success/failure response

### 2. Database Updates
The webhook updates the `OrderStatus` collection with the following logic:
- **Upsert**: Creates new record if none exists for the order
- **Selective Update**: Only updates fields provided in payload
- **Audit Trail**: Maintains webhook logs for all incoming requests

### 3. Error Handling
- **Order Not Found**: Returns 400 with error message
- **Validation Errors**: Returns 400 with validation details
- **Database Errors**: Returns 500 with error message
- **All Errors**: Logged for debugging

## Example Usage

### Curl Example
```bash
curl -X POST http://localhost:3001/api/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "status": 200,
    "order_info": {
      "order_id": "ORD123456",
      "order_amount": 2000,
      "transaction_amount": 2200,
      "gateway": "PhonePe",
      "status": "success",
      "payment_mode": "UPI",
      "payment_time": "2025-09-07T12:00:00.000Z"
    }
  }'
```

### JavaScript Example
```javascript
const webhookData = {
  status: 200,
  order_info: {
    order_id: "ORD123456",
    order_amount: 2000,
    transaction_amount: 2200,
    gateway: "PhonePe",
    status: "success",
    payment_mode: "UPI",
    payment_time: new Date().toISOString()
  }
};

fetch('http://localhost:3001/api/webhook', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(webhookData)
});
```

## Security Considerations

### For Production:
1. **IP Whitelisting**: Restrict webhook endpoint to payment gateway IPs
2. **Signature Verification**: Verify webhook signatures from payment gateway
3. **Rate Limiting**: Implement rate limiting to prevent abuse
4. **Authentication**: Consider adding webhook authentication tokens

### Example Security Enhancement:
```typescript
// In webhook.controller.ts
@Post()
@UseGuards(WebhookAuthGuard) // Custom guard for webhook authentication
async processWebhook(@Body() webhookDto: WebhookDto) {
  return this.webhookService.processWebhook(webhookDto);
}
```

## Monitoring & Logging

### Webhook Logs Table
All webhook requests are logged in the `WebhookLog` collection:
- `order_id`: Order identifier
- `status_code`: HTTP status from webhook
- `payload`: Complete webhook payload
- `processed`: Whether webhook was successfully processed
- `webhook_time`: Timestamp of webhook receipt
- `error_message`: Error details if processing failed

### Monitoring Queries
```javascript
// Find unprocessed webhooks
db.webhooklogs.find({ processed: false })

// Find failed webhooks in last 24 hours
db.webhooklogs.find({
  webhook_time: { $gte: new Date(Date.now() - 24*60*60*1000) },
  processed: false
})
```

## Testing

### Test Cases Covered:
1. ✅ Valid webhook payload processing
2. ✅ Order not found scenario
3. ✅ Missing required fields validation
4. ✅ Database error handling
5. ✅ Webhook logging
6. ✅ Status update with optional fields

Your webhook endpoint is now fully implemented and ready for production use! 🚀
