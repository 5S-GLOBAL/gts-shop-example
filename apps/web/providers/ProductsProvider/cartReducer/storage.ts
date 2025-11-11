'use client';

import { ICart } from '#types';
import { DEFAULTS } from './cartReducer';

const STORAGE_KEY = 'CART_STATE';

class Storage {
  fetch = (): ICart => {
    if (typeof window === 'undefined') {
      return DEFAULTS;
    }

    const rawData = localStorage.getItem(STORAGE_KEY);
    const response = rawData ? JSON.parse(rawData) : DEFAULTS;

    return response;
  };

  update = (request: ICart): ICart => {
    if (typeof window === 'undefined') {
      return request;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(request));
    return request;
  };
}

const storage = new Storage();

export default storage;
