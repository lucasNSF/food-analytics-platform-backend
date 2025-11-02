import { Injectable } from '@nestjs/common';
import { ICubeMetricParser } from 'src/analytics/contracts/cube-metric-parser.contract';
import {
  AnalyticsMetricPayload,
  AnalyticsVisualizationType,
} from 'src/analytics/types/analytics-metric-payload';
import { AxisChartData } from 'src/analytics/types/axis-chart-data';
import { CubeResponseData } from 'src/analytics/types/cube-response-data';

@Injectable()
export class SimpleXYChartParser implements ICubeMetricParser<AxisChartData> {
  validate(props: {
    payload: Pick<
      AnalyticsMetricPayload,
      'dimensions' | 'metrics' | 'visualizationType'
    >;
    data: CubeResponseData['data'];
  }): boolean {
    const { dimensions, metrics, visualizationType } = props.payload;

    const validVisualizationTypes: AnalyticsVisualizationType[] = [
      'bar',
      'area',
      'line',
    ];
    const validDimensions = dimensions?.length === 1;
    const validMetrics = !!metrics && metrics.length >= 1;

    const isValid =
      !!visualizationType &&
      validVisualizationTypes.includes(visualizationType) &&
      validDimensions &&
      validMetrics;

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
  }): AxisChartData {
    const { dimensions, metrics } = props.payload;
    const { data } = props;

    const dimensionKey = dimensions[0].attribute;
    const categories = data.map((row) => row[dimensionKey].toString());

    const series = metrics.map((metric) => {
      const metricKey = metric.attribute;
      const metricLabel = metric.label;

      const seriesData = data.map((row) =>
        parseFloat(row[metricKey].toString()),
      );

      return { name: metricLabel, data: seriesData };
    });

    return { series, xaxis: { categories } };
  }
}
