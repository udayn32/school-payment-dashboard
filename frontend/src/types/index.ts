export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
}

export interface Transaction {
  collect_id: string;
  school_id: string;
  gateway: string;
  order_amount: number;
  transaction_amount: number;
  status: 'pending' | 'success' | 'failed' | 'cancelled';
  custom_order_id: string;
  student_info: {
    name: string;
    id: string;
    email: string;
  };
  payment_time: string;
  payment_mode: string;
  bank_reference: string;
  createdAt: string;
}

export interface TransactionResponse {
  transactions: Transaction[];
  pagination: {
    current_page: number;
    total_pages: number;
    total_records: number;
    per_page: number;
  };
}

export interface CreatePaymentRequest {
  school_id: string;
  trustee_id: string;
  student_info: {
    name: string;
    id: string;
    email: string;
  };
  gateway_name: string;
  order_amount: number;
  custom_order_id: string;
}

export interface PaymentResponse {
  success: boolean;
  order: any;
  payment_url: string;
  collect_id: string;
}

export interface TransactionStatusResponse {
  custom_order_id: string;
  collect_id: string;
  status: string;
  order_amount: number;
  transaction_amount: number;
  payment_time: string;
  payment_message: string;
  gateway: string;
}
