import { Injectable } from '@nestjs/common';
import { QueryRunnerService } from './query-runner.service';
import { CubeQueryBuilderService } from './cube-query-builder.service';
import {
  AnalyticsMetricPayload,
  AnalyticsVisualizationType,
} from '../types/analytics-metric-payload';
import { AnalyticsMetadataService } from './analytics-metadata.service';
import { CubeMetricParserService } from './cube-metric-parser.service';
import { PrebuiltQueryLabels } from '../enums/prebuilt-query-labels.enum';

@Injectable()
export class AnalyticsService {
  constructor(
    private readonly queryRunnerService: QueryRunnerService,
    private readonly queryBuilderService: CubeQueryBuilderService,
    private readonly analyticsMetadataService: AnalyticsMetadataService,
    private readonly cubeMetricParserService: CubeMetricParserService,
  ) {}

  async generateMetric(payload: AnalyticsMetricPayload) {
    const { cubeQuery, translatedPayload } =
      this.queryBuilderService.buildQuery(payload);

    const data = await this.queryRunnerService.runQuery(cubeQuery, payload);

    const metric = this.cubeMetricParserService.mountMetric(
      translatedPayload,
      data,
    );

    return metric;
  }

  getPrebuiltReportContexts() {
    const prebuiltReports: {
      report: PrebuiltQueryLabels;
      label: string;
      visualizationType: AnalyticsVisualizationType;
    }[] = [
      {
        report: PrebuiltQueryLabels.TOP_PRODUCTS_PER_CHANNEL,
        label: 'Top Produtos por Canal de Venda',
        visualizationType: 'table',
      },
      {
        report: PrebuiltQueryLabels.AVERAGE_TICKET_BY_STORE,
        label: 'Ticket Médio por Lojas',
        visualizationType: 'table',
      },
      {
        report: PrebuiltQueryLabels.AVERAGE_TICKET_BY_CHANNEL,
        label: 'Ticket Médio por Canal',
        visualizationType: 'table',
      },
      {
        report: PrebuiltQueryLabels.AVERAGE_DELIVERY_TIME_BY_HOUR,
        label: 'Tempo Médio de Entrega por Hora do Dia',
        visualizationType: 'area',
      },
      {
        report: PrebuiltQueryLabels.AVERAGE_DELIVERY_TIME_BY_DAY,
        label: 'Tempo Médio de Entrega por Dia da Semana',
        visualizationType: 'area',
      },
    ];

    return prebuiltReports;
  }

  async getDistinctValuesOf(field: string) {
    return await this.analyticsMetadataService.getDistinctValuesOf(field);
  }

  async getMetadata() {
    return await this.analyticsMetadataService.getMetadata();
  }
}
