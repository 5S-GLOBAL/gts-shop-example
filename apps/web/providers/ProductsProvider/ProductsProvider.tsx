'use client';

import * as React from 'react';

import { ICart, IProduct } from '#types';
import { IPricesPolicy } from '#app/api/products/prices_policy/route';
import { calcPriceFunction, ICalcPriceParams, ICalcPriceResponse } from './utils/calcPrice';

import {
  cartItemId,
  cartReducer,
  ICartActionTypes,
  ICartAction,
  initialState,
} from './cartReducer/cartReducer';

export interface IProductsContext {
  cart: ICart;
  prices_policy: IPricesPolicy;
  dispatch: React.ActionDispatch<[action: ICartAction]>;
  calcPrice: (params: ICalcPriceParams) => ICalcPriceResponse;
  checkInCart: (product: IProduct, variant: IProduct['variants'][0]) => void;
}

const ProductsContext = React.createContext<IProductsContext | null>(null);

export type Props = {
  children: React.ReactNode;
  prices_policy: IPricesPolicy;
};

export function ProductsProvider({ prices_policy, children }: Props) {
  const calcPrice = calcPriceFunction(prices_policy);
  const [cart, dispatch] = React.useReducer(cartReducer(prices_policy), initialState);

  React.useEffect(() => {
    const doFetch = () => {
      dispatch({ type: ICartActionTypes.FETCH_ITEMS, payload: null });
    };

    window.addEventListener('storage', doFetch);

    return () => {
      window.removeEventListener('storage', doFetch);
    };
  }, []);

  const checkInCart = (product: IProduct, variant: IProduct['variants'][0]) => {
    const id = cartItemId(product, variant);
    return !!cart.items[id];
  };

  return (
    <ProductsContext.Provider value={{ cart, prices_policy, calcPrice, dispatch, checkInCart }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = React.useContext(ProductsContext);

  if (!context) {
    throw new Error('useProducts must be used within a ProductsProvider');
  }

  return context;
}
