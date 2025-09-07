import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getApiInfo() {
    return {
      message: 'School Payment and Dashboard API',
      version: '1.0.0',
      status: 'active',
      endpoints: {
        auth: '/api/auth',
        payments: '/api/payment',
        transactions: '/api/transactions',
        webhooks: '/api/webhook'
      },
      documentation: 'Visit /api endpoints for API functionality'
    };
  }

  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    };
  }
}
