import { IPrice } from './global';
import { IAddress } from './addresses';
import { IProduct } from './products';
import { IProfile } from './profile';

export interface IStatus {
  created_at: string;
  active: boolean;
  name: 'draft' | 'created' | 'purchase' | 'acceptence' | 'package' | 'delivery' | 'cancelled';
  stage: 'idle' | 'started' | 'finished' | 'rejected';
}

export interface ICarrier {
  code: string;
  name: string;
  description: string;
  license_code: string;
  tracking_number: string;
}

export interface IShippment {
  created_at: string;
  number: string;
  carrier: ICarrier | null;
  status: IStatus | null;
  status_history: IStatus[];
  items: IOrderItem[];
}

export interface IPayment {
  provider: string;
  provider_id: string;
  amount: IPrice;
  confirmation_url: string;
  status:
    | 'created'
    | 'succeeded'
    | 'cancelled'
    | 'error'
    | 'waiting_for_capture'
    | 'pending'
    | 'hold';
}

export interface IOrderItem {
  id: string;
  status: IStatus | null;
  status_history: IStatus[];
  carrier: ICarrier | null;
  number: string;
  quantity: number;
  price: IPrice;
  variant_id: string;
  product: IProduct;
}
export interface IOrder {
  id: string;
  created_at: string;
  number: string;
  delivery_type: 'courier' | 'pickup';
  price: IPrice;
  delivery_address: IAddress;
  recipient: IProfile;
  payment: IPayment | null;
  items: IOrderItem[];
}
