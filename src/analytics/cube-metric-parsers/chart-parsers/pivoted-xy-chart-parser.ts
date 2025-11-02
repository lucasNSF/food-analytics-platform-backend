import { Injectable } from '@nestjs/common';
import { ICubeMetricParser } from 'src/analytics/contracts/cube-metric-parser.contract';
import {
  AnalyticsMetricPayload,
  AnalyticsVisualizationType,
} from 'src/analytics/types/analytics-metric-payload';
import { AxisChartData } from 'src/analytics/types/axis-chart-data';
import { CubeResponseData } from 'src/analytics/types/cube-response-data';

@Injectable()
export class PivotedXYChartParser implements ICubeMetricParser<AxisChartData> {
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
      'line',
      'area',
    ];
    const validDimensions = dimensions?.length === 2;
    const validMeasures = metrics?.length === 1;

    const isValid =
      !!visualizationType &&
      validVisualizationTypes.includes(visualizationType) &&
      validDimensions &&
      validMeasures;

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

    const dimensionX = dimensions[0].attribute;
    const pivotDimension = dimensions[1].attribute;
    const measure = metrics[0].attribute;

    const categoriesSet = new Set<string>();
    const seriesNamesSet = new Set<string>();

    const dataMap = new Map<string, number>();

    data.forEach((row) => {
      categoriesSet.add(row[dimensionX].toString());
      seriesNamesSet.add(row[pivotDimension].toString());

      const key = `${row[dimensionX]}_${row[pivotDimension]}`;
      dataMap.set(key, parseFloat(row[measure].toString()));
    });

    const categories = Array.from(categoriesSet);
    const seriesNames = Array.from(seriesNamesSet);

    const series = seriesNames.map((seriesName) => {
      const seriesData = categories.map((category) => {
        const key = `${category}_${seriesName}`;
        return dataMap.get(key) ?? 0;
      });

      return {
        name: seriesName,
        data: seriesData,
      };
    });

    return {
      series,
      xaxis: { categories },
    };
  }
}
