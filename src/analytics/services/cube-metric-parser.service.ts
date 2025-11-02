import {
  BadRequestException,
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import {
  AnalyticsMetricPayload,
  AnalyticsVisualizationType,
} from '../types/analytics-metric-payload';
import { CubeResponseData } from '../types/cube-response-data';
import { CUBE_METRIC_PARSER_STRATEGIES } from '../tokens/cube-metric-parser-strategies.token';
import { ICubeMetricParser } from '../contracts/cube-metric-parser.contract';

@Injectable()
export class CubeMetricParserService {
  constructor(
    @Inject(CUBE_METRIC_PARSER_STRATEGIES)
    private readonly cubeMetricParserStrategies: Map<
      AnalyticsVisualizationType,
      ICubeMetricParser<unknown>
    >,
  ) {}

  mountMetric(payload: AnalyticsMetricPayload, data: CubeResponseData['data']) {
    const strategy = this.cubeMetricParserStrategies.get(
      payload.visualizationType!,
    );

    if (!strategy) {
      throw new InternalServerErrorException(
        `Not supported strategy for ${payload.visualizationType}`,
      );
    }

    const isValid = strategy.validate({ payload, data });

    if (!isValid) {
      throw new BadRequestException('Invalid payload');
    }

    const metric = strategy.parseData({
      data,
      payload: {
        dimensions: payload.dimensions!,
        metrics: payload.metrics!,
        visualizationType: payload.visualizationType!,
      },
    });

    return metric;
  }
}
