import { IsString, IsNumber, IsObject, IsNotEmpty, IsIn, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class WebhookOrderInfoDto {
  @IsString()
  @IsNotEmpty()
  order_id: string; // collect_id/transaction_id

  @IsNumber()
  order_amount: number;

  @IsNumber()
  transaction_amount: number;

  @IsString()
  gateway: string;

  @IsString()
  @IsOptional()
  bank_reference?: string;

  @IsString()
  @IsIn(['success', 'failed', 'pending', 'cancelled'])
  status: string;

  @IsString()
  @IsOptional()
  payment_mode?: string;

  @IsString()
  @IsOptional()
  payment_details?: string;

  @IsString()
  @IsOptional()
  payment_message?: string;

  @IsString()
  @IsOptional()
  payment_time?: string;

  @IsString()
  @IsOptional()
  error_message?: string;
}

export class WebhookDto {
  @IsNumber()
  status: number; // HTTP status code (e.g., 200)

  @IsObject()
  @Type(() => WebhookOrderInfoDto)
  order_info: WebhookOrderInfoDto;
}
