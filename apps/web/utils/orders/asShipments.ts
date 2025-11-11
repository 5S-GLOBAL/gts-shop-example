import { IOrder, IOrderItem, IShippment, IStatus } from '#types';
import _groupBy from 'lodash/groupBy';
import _last from 'lodash/last';
import _sortBy from 'lodash/sortBy';

const STATUS_MAPPER: Record<IStatus['name'], number> = {
  draft: 1,
  created: 1,
  purchase: 1,
  acceptence: 2,
  package: 3,
  delivery: 4,
  cancelled: -1,
};

const compare = (item: IOrderItem): string => {
  const value = [item.carrier?.tracking_number, item.status?.name, item.status?.stage];

  const notEmpty = value.filter((item) => !!item);
  notEmpty.join();

  return notEmpty.join();
};

export const shipmentSteps = (
  shipment: Pick<IShippment, 'created_at' | 'status_history'>
): [number, Record<number, string>] => {
  const { created_at, status_history } = shipment;

  const steps = status_history.reduce<Record<number, string>>(
    (mem, curr) => {
      const key = STATUS_MAPPER[curr.name];
      const value = curr.created_at;

      mem[key] = value;
      return mem;
    },
    { 0: created_at }
  );

  const active = _last([...Object.keys(steps).map((v) => Number(v))])!;

  return [active, steps];
};

export const orderSteps = (order: IOrder): [number, Record<number, string>] => {
  const stepsGroup = order.items.map((item) =>
    shipmentSteps({ created_at: order.created_at, status_history: item.status_history })
  );

  return _sortBy(stepsGroup, (item) => -1 * item[0])[0]!;
};

export const asShipments = (order: IOrder): IShippment[] => {
  const groups = _groupBy(order.items, compare);

  return Object.values(groups).map((items, idx) => {
    const { carrier, status, status_history } = items[0]!;

    return {
      created_at: order.created_at,
      number: String(idx + 1),
      carrier,
      status,
      status_history,
      items,
    };
  });
};
