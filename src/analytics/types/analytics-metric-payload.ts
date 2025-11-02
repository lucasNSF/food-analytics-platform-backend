import {
  CubeFilter,
  DateGranularity,
  PrebuiltDateFilter,
} from './cube-api-query';
import { ReportMemberMetadata } from './report-metadata';

export type AnalyticsMetricPayload = { reportContext: string } & Partial<{
  metrics: ReportMemberMetadata[];
  dimensions: DimensionPayload[];
  filters: CubeFilter[];
  dateFilter: { filter: AnalyticsDateFilter; dimension: string };
  orderBy: Record<string, 'asc' | 'desc'>;
  visualizationType: AnalyticsVisualizationType;
  limit: number;
}>;

type BaseDimensionPayload = Omit<ReportMemberMetadata, 'type'>;

type NonDateDimension = BaseDimensionPayload & {
  type: 'string' | 'number' | 'boolean';
};

type DateDimension = BaseDimensionPayload & {
  type: 'date';
  granularity: DateGranularity;
};

export type DimensionPayload = NonDateDimension | DateDimension;

export type AnalyticsDateFilter = PrebuiltDateFilter | CustomDateFilter;

export type CustomDateFilter = { gte: Date; lte: Date };

export type AnalyticsVisualizationType =
  | 'pie'
  | 'bar'
  | 'line'
  | 'area'
  | 'table'
  | 'kpi';
