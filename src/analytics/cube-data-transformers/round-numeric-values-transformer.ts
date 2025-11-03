import { Injectable } from '@nestjs/common';
import { BaseCubeDataTransformer } from './base-cube-data-transformer';
import { AnalyticsMetadataService } from '../services/analytics-metadata.service';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';

@Injectable()
export class RoundNumericValuesTransformer extends BaseCubeDataTransformer {
  constructor(
    private readonly analyticsMetadataService: AnalyticsMetadataService,
  ) {
    super();
  }

  async transform(
    cubeData: Record<string, string | number>,
    payload: AnalyticsMetricPayload,
  ): Promise<Record<string, string | number>> {
    const metadata = await this.analyticsMetadataService.getMetadata();
    const targetAttributes: string[] = [];
    const precision = 1000;

    metadata.forEach(({ dimensions, metrics }) => {
      dimensions.forEach((dimension) => {
        if (dimension.type === 'number' && !dimension.meta?.['skip_round']) {
          targetAttributes.push(dimension.attribute);
        }
      });

      metrics.forEach((metric) => {
        if (metric.type === 'number' && !metric.meta?.['skip_round']) {
          targetAttributes.push(metric.attribute);
        }
      });
    });

    const transformedData = { ...cubeData };

    targetAttributes.forEach((attribute) => {
      if (transformedData[attribute]) {
        const numberValue = parseFloat(transformedData[attribute].toString());
        transformedData[attribute] =
          Math.round(numberValue * precision) / precision;
      }
    });

    return await super.transform(transformedData, payload);
  }
}
