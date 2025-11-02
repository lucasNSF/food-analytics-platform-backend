import { Injectable } from '@nestjs/common';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';
import { CubeApiQuery, CubeTimeDimensionQuery } from '../types/cube-api-query';

@Injectable()
export class CubeQueryTranslatorService {
  translate(query: AnalyticsMetricPayload): CubeApiQuery {
    const translatedDimensions: string[] = [];
    const mapTimeDimensions = new Map<string, CubeTimeDimensionQuery>();

    for (const dimension of query.dimensions ?? []) {
      if (dimension.type === 'date') {
        mapTimeDimensions.set(dimension.attribute, {
          dimension: dimension.attribute,
          granularity: dimension.granularity,
        });

        continue;
      }

      translatedDimensions.push(dimension.attribute);
    }

    if (query.dateFilter) {
      const { dimension, filter } = query.dateFilter;

      const timeDimensionQuery = mapTimeDimensions.get(dimension) ?? {
        dimension: dimension,
      };

      timeDimensionQuery.dateRange =
        typeof filter === 'object'
          ? [filter.gte.toISOString(), filter.lte.toISOString()]
          : filter;

      mapTimeDimensions.set(timeDimensionQuery.dimension, timeDimensionQuery);
    }

    const translatedMeasures = query.metrics?.map((data) => data.attribute);
    const translatedTimeDimensions = Array.from(mapTimeDimensions.values());

    return {
      measures: translatedMeasures,
      dimensions: translatedDimensions,
      filters: query.filters,
      timeDimensions: translatedTimeDimensions,
      limit: query.limit,
      order: query.orderBy,
    };
  }
}
