import { IPricesPolicy, IPricesRuleValue } from '#app/api/products/prices_policy/route.ts';
import { IPrice } from '#types';

export interface ICalcPriceParams {
  price: IPrice;
  price_street: IPrice;
  exchange_to: string;
}

export interface ICalcPriceResponse {
  price: IPrice;
  price_street: IPrice;
  price_origin: IPrice;
  discount: number;
}

const roundAmount = (value: number): number => {
  return Math.round(value);
};

const exchangeRate = (from: string, to: string, prices_policy: IPricesPolicy): number => {
  const rateStr = [from, to].join('_to_').toUpperCase();

  const rate = prices_policy.exchange_rates.rates[rateStr];
  if (!rate) {
    throw new Error('Exchange rate not found, check settings!');
  }

  return rate;
};

const policyRule = (prices_policy: IPricesPolicy, price: IPrice) => {
  const rule = prices_policy.rules.find((rule) => {
    return price.amount > rule.from_amount && price.amount <= rule.to_amount;
  });

  if (!rule) {
    throw new Error('Prices rule not found, check settings!');
  }

  return rule;
};

const policyRuleCalc = (amount: number, value: IPricesRuleValue): number => {
  const { numeric, ratio } = value;
  if (numeric) return numeric;
  if (ratio) return amount * ratio - amount;

  return 0;
};

const policyRuleApply = (rule: IPricesPolicy['rules'][0], price: IPrice) => {
  if (price.currency !== 'EUR') {
    throw new Error('For pricing purposes, only the EUR can be used as the base currency.');
  }

  const baseAmount = price.amount;
  let amount = baseAmount;

  amount += policyRuleCalc(baseAmount, rule.acquiring);
  amount += policyRuleCalc(baseAmount, rule.warehouse);
  amount += policyRuleCalc(baseAmount, rule.delivery);
  amount += policyRuleCalc(baseAmount, rule.markup);
  amount += policyRuleCalc(baseAmount, rule.insurance);
  amount += policyRuleCalc(baseAmount, rule.exchange);
  amount += policyRuleCalc(baseAmount, rule.other);

  return { ...price, amount };
};

export const calcPriceFunction =
  (prices_policy: IPricesPolicy) =>
  ({ price, price_street, exchange_to }: ICalcPriceParams): ICalcPriceResponse => {
    const rate = exchangeRate(price.currency, exchange_to, prices_policy);
    const rule = policyRule(prices_policy, price);

    let discount = (1 - price.amount / price_street.amount) * 100;
    discount = Math.round(discount);

    let newPrice = policyRuleApply(rule, price);

    newPrice = {
      amount: roundAmount(newPrice.amount * rate),
      currency: exchange_to.toUpperCase(),
    };

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const newPriceStreet = {
      amount: roundAmount((newPrice.amount * (discount + 100)) / 100),
      currency: exchange_to.toUpperCase(),
    };

    return { price: newPrice, price_street: newPrice, price_origin: price, discount: 0 };
  };
