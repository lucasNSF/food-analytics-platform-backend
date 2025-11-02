export type CubeApiQuery = Partial<{
  dimensions: string[];
  measures: string[];
  filters: CubeFilter[];
  timeDimensions: CubeTimeDimensionQuery[];
  order: Record<string, 'asc' | 'desc'>;
  limit: number;
}>;

export type CubeFilter = {
  member: string;
  operator: string;
  values: string[];
};

export type CubeTimeDimensionQuery = {
  dimension: string;
  granularity?: DateGranularity;
  dateRange?: [startDate: string, endDate: string] | PrebuiltDateFilter;
};

export type DateGranularity =
  | 'year'
  | 'quarter'
  | 'month'
  | 'week'
  | 'day'
  | 'hour'
  | 'minute'
  | 'second';

export type PrebuiltDateFilter =
  | 'today'
  | 'yesterday'
  | 'this week'
  | 'this month'
  | 'this quarter'
  | 'this year'
  | 'last 7 days'
  | 'last 30 days'
  | 'last week'
  | 'last month'
  | 'last quarter'
  | 'last year'
  | 'last 12 months';
