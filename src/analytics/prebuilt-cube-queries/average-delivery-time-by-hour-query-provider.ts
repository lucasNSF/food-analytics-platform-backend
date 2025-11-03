import { IPrebuiltCubeQueryProvider } from '../contracts/prebuilt-cube-query-provider.contract';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';

export class AverageDeliveryTimeByHourQueryProvider
  implements IPrebuiltCubeQueryProvider
{
  getQuery(
    visualizationType: AnalyticsMetricPayload['visualizationType'],
    dateFilter: AnalyticsMetricPayload['dateFilter'],
  ): AnalyticsMetricPayload {
    return {
      reportContext: 'averageDeliveryTimeByHour',
      dateFilter,
      visualizationType: visualizationType ?? 'area',
      dimensions: [
        {
          attribute: 'orders_view.order_hour_of_day',
          type: 'number',
          label: 'Hora do dia',
        },
      ],
      metrics: [
        {
          attribute: 'orders_view.average_delivery_time_minutes',
          label: 'Tempo médio de entrega (minutos)',
          type: 'number',
        },
      ],
      orderBy: {
        'orders_view.average_delivery_time_minutes': 'desc',
      },
    };
  }
}
