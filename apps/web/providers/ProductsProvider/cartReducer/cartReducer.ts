import storage from './storage';
import { calcPriceFunction } from '../utils/calcPrice';

import { IPricesPolicy } from '#app/api/products/prices_policy/route';
import { ICart, ICartItem, IPrice, IProduct } from '#types';

export enum ICartActionTypes {
  ADD_ITEM = 'ADD_ITEM',
  REMOVE_ITEM = 'REMOVE_ITEM',
  INCREASE_ITEM = 'INCREASE_ITEM',
  DECREASE_ITEM = 'DECREASE_ITEM',
  CLEAR_ITEMS = 'CLEAR_ITEMS',
  FETCH_ITEMS = 'FETCH_ITEMS',
}

export interface IAddItem {
  type: ICartActionTypes.ADD_ITEM;
  payload: {
    product: IProduct;
    variant: IProduct['variants'][0];
    quantity: number;
  };
}

export interface IRemoveItem {
  type: ICartActionTypes.REMOVE_ITEM;
  payload: {
    product: IProduct;
    variant: IProduct['variants'][0];
  };
}

export interface IIncreaseItem {
  type: ICartActionTypes.INCREASE_ITEM;
  payload: {
    id: string;
  };
}

export interface IDecreaseItem {
  type: ICartActionTypes.DECREASE_ITEM;
  payload: {
    id: string;
  };
}

export interface IClearItems {
  type: ICartActionTypes.CLEAR_ITEMS;
  payload: null;
}

export interface IFetchItems {
  type: ICartActionTypes.FETCH_ITEMS;
  payload: null;
}

export type ICartAction =
  | IAddItem
  | IRemoveItem
  | IIncreaseItem
  | IDecreaseItem
  | IClearItems
  | IFetchItems;

export const DEFAULTS: ICart = {
  totalPrice: { amount: 0, currency: 'RUB' },
  totalQty: 0,
  items: {},
};

export const calcTotalQty = (items: ICartItem[]): number => {
  const value = items.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  return value;
};

export const calcTotalPrice = (items: ICartItem[]): IPrice => {
  const value = items.reduce(
    (sum, item) => {
      return {
        amount: sum.amount + item.price.amount * item.quantity,
        currency: item.price.currency,
      };
    },
    { amount: 0, currency: 'RUB' }
  );

  return value;
};

export const cartItemId = (product: IProduct, variant: IProduct['variants'][0]) => {
  return [product.id, variant.provider_id].join('_');
};

export const cartReducer =
  (prices_policy: IPricesPolicy) => (state: ICart, action: ICartAction) => {
    const calcPrice = calcPriceFunction(prices_policy);
    const { type, payload } = action;

    switch (type) {
      case ICartActionTypes.ADD_ITEM: {
        const { product, variant, quantity } = payload;
        const id = cartItemId(product, variant);

        const { price } = calcPrice({
          price: variant.price,
          price_street: variant.price_street,
          exchange_to: 'RUB',
        });

        const items = {
          ...state.items,
          [id]: { id, price, quantity, product, variant_id: variant.provider_id },
        };

        const itemsList = Object.values(items);
        const totalPrice = calcTotalPrice(itemsList);
        const totalQty = calcTotalQty(itemsList);

        return storage.update({ ...state, totalPrice, totalQty, items });
      }

      case ICartActionTypes.REMOVE_ITEM: {
        const { product, variant } = payload;
        const id = cartItemId(product, variant);

        const items = { ...state.items };
        delete items[id];

        const itemsList = Object.values(items);
        const totalPrice = calcTotalPrice(itemsList);
        const totalQty = calcTotalQty(itemsList);

        return storage.update({ ...state, totalPrice, totalQty, items });
      }

      case ICartActionTypes.INCREASE_ITEM: {
        const { id } = payload;

        const item = state.items[id];
        if (!item) {
          return state;
        }

        state.items[id] = {
          ...item,
          quantity: item.quantity + 1,
        };

        const itemsList = Object.values(state.items);
        const totalPrice = calcTotalPrice(itemsList);
        const totalQty = calcTotalQty(itemsList);

        return storage.update({ ...state, totalPrice, totalQty });
      }

      case ICartActionTypes.DECREASE_ITEM: {
        const { id } = payload;

        const item = state.items[id];
        if (!item) {
          return state;
        }

        state.items[id] = {
          ...item,
          quantity: item.quantity > 1 ? item.quantity - 1 : 1,
        };

        const itemsList = Object.values(state.items);
        const totalPrice = calcTotalPrice(itemsList);
        const totalQty = calcTotalQty(itemsList);

        return storage.update({ ...state, totalPrice, totalQty });
      }

      case ICartActionTypes.CLEAR_ITEMS:
        return storage.update(DEFAULTS);

      case ICartActionTypes.FETCH_ITEMS:
        return storage.fetch();

      default:
        return state;
    }
  };

export const initialState = storage.fetch();
