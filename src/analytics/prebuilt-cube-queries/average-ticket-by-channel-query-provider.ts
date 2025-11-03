import { IPrebuiltCubeQueryProvider } from '../contracts/prebuilt-cube-query-provider.contract';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';

export class AverageTicketByChannelQueryProvider
  implements IPrebuiltCubeQueryProvider
{
  getQuery(
    visualizationType: AnalyticsMetricPayload['visualizationType'],
    dateFilter: AnalyticsMetricPayload['dateFilter'],
  ): AnalyticsMetricPayload {
    return {
      reportContext: 'averageTicketByChannel',
      dateFilter,
      visualizationType: visualizationType ?? 'table',
      dimensions: [
        {
          attribute: 'orders_view.channels_name',
          type: 'string',
          label: 'Canal',
        },
        {
          attribute: 'orders_view.order_date',
          type: 'date',
          granularity: 'month',
          label: 'Data do pedido',
        },
      ],
      metrics: [
        {
          attribute: 'orders_view.average_ticket',
          type: 'number',
          label: 'Ticket médio',
        },
      ],
      orderBy: {
        'orders_view.order_date': 'desc',
      },
    };
  }
}
