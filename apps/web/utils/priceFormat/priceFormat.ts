import { IPrice } from '#types';

export const priceFormat = (value: IPrice): string => {
  const priceValue = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: value.currency,
    maximumFractionDigits: 0,
  }).format(value.amount);

  return priceValue;
};
