import api from './api';
import { 
  LoginRequest, 
  RegisterRequest, 
  AuthResponse,
  TransactionResponse,
  CreatePaymentRequest,
  PaymentResponse,
  TransactionStatusResponse
} from '../types';

export const authService = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
};

export const transactionService = {
  getAllTransactions: async (
    page: number = 1,
    limit: number = 10,
    sort: string = 'createdAt',
    order: string = 'desc'
  ): Promise<TransactionResponse> => {
    const response = await api.get(`/transactions?page=${page}&limit=${limit}&sort=${sort}&order=${order}`);
    return response.data;
  },

  getTransactionsBySchool: async (
    schoolId: string,
    page: number = 1,
    limit: number = 10
  ): Promise<TransactionResponse> => {
    const response = await api.get(`/transactions/school/${schoolId}?page=${page}&limit=${limit}`);
    return response.data;
  },

  getTransactionStatus: async (customOrderId: string): Promise<TransactionStatusResponse> => {
    const response = await api.get(`/transaction-status/${customOrderId}`);
    return response.data;
  },
};

export const paymentService = {
  createPayment: async (data: CreatePaymentRequest): Promise<PaymentResponse> => {
    const response = await api.post('/payment/create-payment', data);
    return response.data;
  },

  getPaymentStatus: async (customOrderId: string): Promise<TransactionStatusResponse> => {
    const response = await api.get(`/payment/status/${customOrderId}`);
    return response.data;
  },
};
