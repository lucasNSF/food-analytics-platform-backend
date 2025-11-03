import { Injectable } from '@nestjs/common';
import { BaseCubeDataTransformer } from './base-cube-data-transformer';
import { AnalyticsMetadataService } from '../services/analytics-metadata.service';
import {
  AnalyticsMetricPayload,
  AnalyticsVisualizationType,
} from '../types/analytics-metric-payload';

@Injectable()
export class CurrencyTransformer extends BaseCubeDataTransformer {
  constructor(
    private readonly analyticsMetadataService: AnalyticsMetadataService,
  ) {
    super();
  }

  async transform(
    cubeData: Record<string, string | number>,
    payload: AnalyticsMetricPayload,
  ): Promise<Record<string, string | number>> {
    const invalidVisualizationTypes: AnalyticsVisualizationType[] = [
      'area',
      'bar',
      'line',
      'pie',
    ];

    if (
      !payload.visualizationType ||
      invalidVisualizationTypes.includes(payload.visualizationType)
    ) {
      return await super.transform(cubeData, payload);
    }

    const metadata = await this.analyticsMetadataService.getMetadata();
    const targetAttributes: string[] = [];

    metadata.forEach(({ dimensions, metrics }) => {
      dimensions.forEach((dimension) => {
        if (dimension.meta?.['format'] === 'currency') {
          targetAttributes.push(dimension.attribute);
        }
      });

      metrics.forEach((metric) => {
        if (metric.meta?.['format'] === 'currency') {
          targetAttributes.push(metric.attribute);
        }
      });
    });

    const transformedData = { ...cubeData };
    const formatter = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

    targetAttributes.forEach((attribute) => {
      if (transformedData[attribute]) {
        const numberValue = parseFloat(transformedData[attribute].toString());
        const formattedNumber = formatter.format(numberValue);
        transformedData[attribute] = formattedNumber;
      }
    });

    return await super.transform(transformedData, payload);
  }
}
