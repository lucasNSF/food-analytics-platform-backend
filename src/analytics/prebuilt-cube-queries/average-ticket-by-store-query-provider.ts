import { IPrebuiltCubeQueryProvider } from '../contracts/prebuilt-cube-query-provider.contract';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';

export class AverageTicketByStoreQueryProvider
  implements IPrebuiltCubeQueryProvider
{
  getQuery(
    visualizationType: AnalyticsMetricPayload['visualizationType'],
    dateFilter: AnalyticsMetricPayload['dateFilter'],
  ): AnalyticsMetricPayload {
    return {
      reportContext: 'averageTicketByStore',
      dateFilter,
      visualizationType: visualizationType ?? 'table',
      dimensions: [
        {
          attribute: 'orders_view.stores_name',
          label: 'Loja',
          type: 'string',
        },
        {
          attribute: 'orders_view.order_date',
          type: 'date',
          label: 'Data da venda',
          granularity: 'month',
        },
      ],
      metrics: [
        {
          attribute: 'orders_view.average_ticket',
          label: 'Ticket médio',
          type: 'number',
        },
      ],
      orderBy: {
        'orders_view.order_date': 'desc',
      },
    };
  }
}
