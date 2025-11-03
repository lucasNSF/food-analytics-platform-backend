import { IPrebuiltCubeQueryProvider } from '../contracts/prebuilt-cube-query-provider.contract';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';

export class AverageDeliveryTimeByDayQueryProvider
  implements IPrebuiltCubeQueryProvider
{
  getQuery(
    visualizationType: AnalyticsMetricPayload['visualizationType'],
    dateFilter: AnalyticsMetricPayload['dateFilter'],
  ): AnalyticsMetricPayload {
    return {
      reportContext: 'averageDeliveryTimeByDay',
      dateFilter,
      visualizationType: visualizationType ?? 'area',
      dimensions: [
        {
          attribute: 'orders_view.order_day_of_week',
          type: 'number',
          label: 'Dia da semana',
        },
      ],
      metrics: [
        {
          attribute: 'orders_view.average_delivery_time_minutes',
          type: 'number',
          label: 'Tempo médio de entrega (minutos)',
        },
      ],
      orderBy: {
        'orders_view.average_delivery_time_minutes': 'desc',
      },
    };
  }
}
