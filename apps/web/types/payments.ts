import { IPrice } from './global';

export interface IRewardMetadata {
  type: 'reward';
  order_number: string;
  description: string;
  order_price: IPrice;
  fee: number;
  fee_price: IPrice;
  partner_id: string;
}

export interface IReward {
  id: string;
  created_at: string;
  updated_at: string;
  status: 'charged' | 'pay';
  profile_id: string;
  metadata: IRewardMetadata;
  balance: IPrice;
}
