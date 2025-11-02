import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';
import { CubeResponseData } from '../types/cube-response-data';

export interface ICubeMetricParser<T> {
  validate(props: {
    payload: Pick<
      AnalyticsMetricPayload,
      'dimensions' | 'metrics' | 'visualizationType'
    >;
    data: CubeResponseData['data'];
  }): boolean;

  parseData(props: {
    payload: Required<
      Pick<
        AnalyticsMetricPayload,
        'dimensions' | 'metrics' | 'visualizationType'
      >
    >;
    data: CubeResponseData['data'];
  }): T;
}
