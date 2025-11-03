import { IPrebuiltCubeQueryProvider } from '../contracts/prebuilt-cube-query-provider.contract';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';

export class TopProductsPerChannelQueryProvider
  implements IPrebuiltCubeQueryProvider
{
  getQuery(
    visualizationType: AnalyticsMetricPayload['visualizationType'],
    dateFilter: AnalyticsMetricPayload['dateFilter'],
  ): AnalyticsMetricPayload {
    return {
      reportContext: 'topProductsPerChannel',
      visualizationType: visualizationType ?? 'table',
      metrics: [],
      dimensions: [
        {
          attribute: 'top_products_per_channel.channel_name',
          type: 'string',
          label: 'Canal',
        },
        {
          attribute: 'top_products_per_channel.product',
          type: 'string',
          label: 'Produto',
        },
        {
          attribute: 'top_products_per_channel.total_sold',
          type: 'number',
          label: 'Quantidade total vendida',
        },
        {
          attribute: 'top_products_per_channel.classification',
          type: 'number',
          label: 'Classificação',
        },
      ],
      filters: [
        {
          member: 'top_products_per_channel.classification',
          operator: 'lte',
          values: ['10'],
        },
      ],
      orderBy: {
        'top_products_per_channel.channel_name': 'asc',
        'top_products_per_channel.classification': 'asc',
      },
      dateFilter,
    };
  }
}
