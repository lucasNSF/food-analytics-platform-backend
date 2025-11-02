import { Injectable } from '@nestjs/common';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';
import { CubeApiQuery } from '../types/cube-api-query';
import { CubeQueryTranslatorService } from './cube-query-translator.service';
import { IPrebuiltCubeQueryProvider } from '../contracts/prebuilt-cube-query-provider.contract';
import { TopProductsPerChannelQueryProvider } from '../prebuilt-cube-queries/top-products-per-channel-query-provider';
import { AverageTicketByChannelQueryProvider } from '../prebuilt-cube-queries/average-ticket-by-channel-query-provider';
import { AverageTicketByStoreQueryProvider } from '../prebuilt-cube-queries/average-ticket-by-store-query-provider';
import { AverageDeliveryTimeByDayQueryProvider } from '../prebuilt-cube-queries/average-delivery-time-by-day-query-provider';
import { AverageDeliveryTimeByHourQueryProvider } from '../prebuilt-cube-queries/average-delivery-time-by-hour-query-provider';

type ReportContext = string;

@Injectable()
export class CubeQueryBuilderService {
  private readonly prebuiltQueries: Map<
    ReportContext,
    IPrebuiltCubeQueryProvider
  > = new Map([
    ['topProductsPerChannel', new TopProductsPerChannelQueryProvider()],
    ['averageTicketByChannel', new AverageTicketByChannelQueryProvider()],
    ['averageTicketByStore', new AverageTicketByStoreQueryProvider()],
    ['averageDeliveryTimeByDay', new AverageDeliveryTimeByDayQueryProvider()],
    ['averageDeliveryTimeByHour', new AverageDeliveryTimeByHourQueryProvider()],
  ]);

  constructor(
    private readonly cubeQueryTranslator: CubeQueryTranslatorService,
  ) {}

  buildQuery(payload: AnalyticsMetricPayload): {
    translatedPayload: AnalyticsMetricPayload;
    cubeQuery: CubeApiQuery;
  } {
    const query =
      this.prebuiltQueries
        .get(payload.reportContext)
        ?.getQuery(payload.visualizationType, payload.dateFilter) ?? payload;

    const result = this.cubeQueryTranslator.translate(query);

    return { translatedPayload: query, cubeQuery: result };
  }
}
