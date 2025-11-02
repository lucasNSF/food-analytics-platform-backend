import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ICubeMetricParser } from '../contracts/cube-metric-parser.contract';
import { CHART_PARSERS } from '../tokens/chart-parsers.token';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';
import { AxisChartData } from '../types/axis-chart-data';
import { CubeResponseData } from '../types/cube-response-data';
import { NonAxisChartData } from '../types/non-axis-chart-data';

@Injectable()
export class ChartMetricParser
  implements ICubeMetricParser<AxisChartData | NonAxisChartData>
{
  constructor(
    @Inject(CHART_PARSERS)
    private readonly chartParsers: ICubeMetricParser<
      AxisChartData | NonAxisChartData
    >[],
  ) {}

  validate(props: {
    payload: Pick<
      AnalyticsMetricPayload,
      'dimensions' | 'metrics' | 'visualizationType'
    >;
    data: CubeResponseData['data'];
  }): boolean {
    return this.chartParsers.some((parser) => parser.validate(props));
  }

  parseData(props: {
    payload: Required<
      Pick<
        AnalyticsMetricPayload,
        'dimensions' | 'metrics' | 'visualizationType'
      >
    >;
    data: CubeResponseData['data'];
  }): AxisChartData | NonAxisChartData {
    for (const chartParser of this.chartParsers) {
      const isValid = chartParser.validate(props);

      if (isValid) {
        return chartParser.parseData(props);
      }
    }

    throw new InternalServerErrorException(
      `No chart parser found for visualization: ${props.payload.visualizationType}`,
    );
  }
}
