import * as React from 'react';

import { IPrice, IReportCountResponse, IReward } from '#types';
import { IRewardsQuery } from '#app/api/partners/rewards/route';
import { partnerService } from '#services/partnerService';

export interface IBalance {
  balance: IPrice;
  rewards: IPrice;
  payout: IPrice;
}

function usePartners() {
  const [rewards, setRewards] = React.useState<IReward[]>([]);
  const [balance, setBalance] = React.useState<IBalance | null>(null);
  const [usersCount, setUsersCount] = React.useState<IReportCountResponse | null>(null);
  const [ordersCount, setOrdersCount] = React.useState<IReportCountResponse | null>(null);

  const fetchRewards = async (query?: IRewardsQuery) => {
    const { data } = await partnerService().rewardsList(query);
    setRewards(data);
  };

  const fetchBalance = async () => {
    const { data } = await partnerService().balance();
    setBalance(data);
  };

  const fetchUsersCount = async (query?: Record<string, string>) => {
    const response = await partnerService().reportsUsersCount(query);
    setUsersCount(response);
  };

  const fetchOrdersCount = async (query?: Record<string, string>) => {
    const response = await partnerService().reportsOrdersCount(query);
    setOrdersCount(response);
  };

  return {
    rewards,
    fetchRewards,
    balance,
    fetchBalance,
    usersCount,
    fetchUsersCount,
    ordersCount,
    fetchOrdersCount,
  };
}

export { usePartners };
