import { Injectable } from '@nestjs/common';
import { BaseCubeDataTransformer } from './base-cube-data-transformer';
import { AnalyticsMetadataService } from '../services/analytics-metadata.service';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';

@Injectable()
export class DayOfWeekTransformer extends BaseCubeDataTransformer {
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

    metadata.forEach(({ dimensions }) => {
      dimensions.forEach((dimension) => {
        if (dimension.meta?.['parse_to'] === 'day_of_week') {
          targetAttributes.push(dimension.attribute);
        }
      });
    });

    const transformedData = { ...cubeData };

    targetAttributes.forEach((attribute) => {
      if (transformedData[attribute]) {
        const dayIndex = parseInt(transformedData[attribute].toString());
        transformedData[attribute] = this.mapIndexToDay(dayIndex);
      }
    });

    return await super.transform(transformedData, payload);
  }

  private mapIndexToDay(index: number): string {
    const days = [
      'Domingo',
      'Segunda-feira',
      'Terça-feira',
      'Quarta-feira',
      'Quinta-feira',
      'Sexta-feira',
      'Sábado',
    ];

    return days[index] || 'Inválido';
  }
}
