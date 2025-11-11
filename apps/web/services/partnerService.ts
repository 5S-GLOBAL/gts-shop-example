import { apiFetch } from '#lib/apiClient';

import { IPartnerCreateQuery, IPartnerResponse } from '#app/api/partners/route';
import { IRewardsQuery, IRewardsResponse } from '#app/api/partners/rewards/route';
import { IPartnersBalanceResponse } from '#app/api/partners/balance/route';
import { IReportCountResponse } from '#types';

export const partnerService = (cookies?: string) => ({
  create: async (query: IPartnerCreateQuery) => {
    return apiFetch<IPartnerResponse>(
      '/api/partners/',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(query),
      },
      { cookies }
    );
  },

  balance: async () => {
    return apiFetch<IPartnersBalanceResponse>(
      `/api/partners/balance?`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      },
      { cookies }
    );
  },

  rewardsList: async (query?: IRewardsQuery) => {
    const searchParams = new URLSearchParams(query);

    return apiFetch<IRewardsResponse>(
      `/api/partners/rewards?${searchParams.toString()}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(query),
      },
      { cookies }
    );
  },

  reportsUsersCount: async (query?: Record<string, string>) => {
    const searchParams = new URLSearchParams(query);

    return apiFetch<IReportCountResponse>(
      `/api/partners/reports/users_count?${searchParams.toString()}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(query),
      },
      { cookies }
    );
  },

  reportsOrdersCount: async (query?: Record<string, string>) => {
    const searchParams = new URLSearchParams(query);

    return apiFetch<IReportCountResponse>(
      `/api/partners/reports/orders_count?${searchParams.toString()}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(query),
      },
      { cookies }
    );
  },
});
