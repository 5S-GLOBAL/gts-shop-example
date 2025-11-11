export interface IReportCountResponse {
  meta: {
    profile_id: string;
    from_date: string;
    to_date: string;
    total: number;
  };
  data: Record<string, number>;
}
