import { Injectable } from '@nestjs/common';
import { IPrebuiltCubeQueryProvider } from '../contracts/prebuilt-cube-query-provider.contract';
import { PrebuiltQueryLabels } from '../enums/prebuilt-query-labels.enum';
import { AverageDeliveryTimeByDayQueryProvider } from '../prebuilt-cube-queries/average-delivery-time-by-day-query-provider';
import { AverageDeliveryTimeByHourQueryProvider } from '../prebuilt-cube-queries/average-delivery-time-by-hour-query-provider';
import { AverageTicketByChannelQueryProvider } from '../prebuilt-cube-queries/average-ticket-by-channel-query-provider';
import { AverageTicketByStoreQueryProvider } from '../prebuilt-cube-queries/average-ticket-by-store-query-provider';
import { TopProductsPerChannelQueryProvider } from '../prebuilt-cube-queries/top-products-per-channel-query-provider';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';
import { CubeApiQuery } from '../types/cube-api-query';
import { CubeQueryTranslatorService } from './cube-query-translator.service';

@Injectable()
export class CubeQueryBuilderService {
  private readonly prebuiltQueries: Map<
    PrebuiltQueryLabels,
    IPrebuiltCubeQueryProvider
  > = new Map([
    [
      PrebuiltQueryLabels.TOP_PRODUCTS_PER_CHANNEL,
      new TopProductsPerChannelQueryProvider(),
    ],
    [
      PrebuiltQueryLabels.AVERAGE_TICKET_BY_CHANNEL,
      new AverageTicketByChannelQueryProvider(),
    ],
    [
      PrebuiltQueryLabels.AVERAGE_TICKET_BY_STORE,
      new AverageTicketByStoreQueryProvider(),
    ],
    [
      PrebuiltQueryLabels.AVERAGE_DELIVERY_TIME_BY_DAY,
      new AverageDeliveryTimeByDayQueryProvider(),
    ],
    [
      PrebuiltQueryLabels.AVERAGE_DELIVERY_TIME_BY_HOUR,
      new AverageDeliveryTimeByHourQueryProvider(),
    ],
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
        .get(payload.reportContext as PrebuiltQueryLabels)
        ?.getQuery(payload.visualizationType, payload.dateFilter) ?? payload;

    const result = this.cubeQueryTranslator.translate(query);

    return { translatedPayload: query, cubeQuery: result };
  }
}
