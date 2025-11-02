import { Injectable } from '@nestjs/common';
import { ICubeMetricParser } from '../contracts/cube-metric-parser.contract';
import { KpiData } from '../types/kpi-data';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';
import { CubeResponseData } from '../types/cube-response-data';

@Injectable()
export class KpiMetricParser implements ICubeMetricParser<KpiData> {
  validate(props: {
    payload: Pick<
      AnalyticsMetricPayload,
      'dimensions' | 'metrics' | 'visualizationType'
    >;
    data: CubeResponseData['data'];
  }): boolean {
    const { dimensions, metrics, visualizationType } = props.payload;

    const isValid =
      visualizationType === 'kpi' &&
      (dimensions?.length === 0 || !dimensions) &&
      metrics?.length === 1;

    return isValid;
  }

  parseData(props: {
    payload: Required<
      Pick<
        AnalyticsMetricPayload,
        'dimensions' | 'metrics' | 'visualizationType'
      >
    >;
    data: CubeResponseData['data'];
  }): KpiData {
    const { metrics } = props.payload;
    const { data } = props;

    const metricKey = metrics[0].attribute;
    const metricLabel = metrics[0].label;

    const row = data[0];

    const value = row[metricKey] ?? 0;

    return {
      label: metricLabel,
      value,
    };
  }
}
