import { Injectable } from '@nestjs/common';
import { QueryRunnerService } from './query-runner.service';
import { CubeQueryBuilderService } from './cube-query-builder.service';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';
import { AnalyticsMetadataService } from './analytics-metadata.service';
import { CubeMetricParserService } from './cube-metric-parser.service';

@Injectable()
export class AnalyticsService {
  constructor(
    private readonly queryRunnerService: QueryRunnerService,
    private readonly queryBuilderService: CubeQueryBuilderService,
    private readonly analyticsMetadataService: AnalyticsMetadataService,
    private readonly cubeMetricParserService: CubeMetricParserService,
  ) {}

  async generateMetric(payload: AnalyticsMetricPayload) {
    const { cubeQuery, translatedPayload } =
      this.queryBuilderService.buildQuery(payload);

    const data = await this.queryRunnerService.runQuery(cubeQuery, payload);

    const metric = this.cubeMetricParserService.mountMetric(
      translatedPayload,
      data,
    );

    return metric;
  }

  async getDistinctValuesOf(field: string) {
    return await this.analyticsMetadataService.getDistinctValuesOf(field);
  }

  async getMetadata() {
    return await this.analyticsMetadataService.getMetadata();
  }
}
