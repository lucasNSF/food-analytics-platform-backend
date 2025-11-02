import { Injectable } from '@nestjs/common';
import { ICubeMetricParser } from 'src/analytics/contracts/cube-metric-parser.contract';
import { AnalyticsMetricPayload } from 'src/analytics/types/analytics-metric-payload';
import { CubeResponseData } from 'src/analytics/types/cube-response-data';
import { NonAxisChartData } from 'src/analytics/types/non-axis-chart-data';

@Injectable()
export class PieChartParser implements ICubeMetricParser<NonAxisChartData> {
  validate(props: {
    payload: Pick<
      AnalyticsMetricPayload,
      'dimensions' | 'metrics' | 'visualizationType'
    >;
    data: CubeResponseData['data'];
  }): boolean {
    const { dimensions, metrics, visualizationType } = props.payload;

    const isValid =
      visualizationType === 'pie' &&
      dimensions?.length === 1 &&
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
  }): NonAxisChartData {
    const { dimensions, metrics } = props.payload;
    const { data } = props;

    const dimensionKey = dimensions[0].attribute;
    const measureKey = metrics[0].attribute;

    const series: number[] = [];
    const labels: string[] = [];

    data.forEach((row) => {
      labels.push(row[dimensionKey].toString());
      series.push(parseFloat(row[measureKey].toString()));
    });

    return {
      labels,
      series,
    };
  }
}
