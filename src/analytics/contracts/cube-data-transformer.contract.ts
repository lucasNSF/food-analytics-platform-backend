import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';

export interface ICubeDataTransformer {
  setNext(transformer: ICubeDataTransformer): void;

  transform(
    cubeData: Record<string, string | number>,
    payload: AnalyticsMetricPayload,
  ): Promise<Record<string, string | number>>;
}
