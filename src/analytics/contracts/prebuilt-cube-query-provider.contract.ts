import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';

export interface IPrebuiltCubeQueryProvider {
  getQuery(
    visualizationType: AnalyticsMetricPayload['visualizationType'],
    dateFilter: AnalyticsMetricPayload['dateFilter'],
  ): AnalyticsMetricPayload;
}
