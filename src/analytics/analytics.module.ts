import { Module } from '@nestjs/common';
import { AnalyticsController } from './controllers/analytics.controller';
import { DayOfWeekTransformer } from './cube-data-transformers/day-of-week-transformer';
import { ChartMetricParser } from './cube-metric-parsers/chart-metric-parser';
import { PieChartParser } from './cube-metric-parsers/chart-parsers/pie-chart-parser';
import { PivotedXYChartParser } from './cube-metric-parsers/chart-parsers/pivoted-xy-chart-parser';
import { SimpleXYChartParser } from './cube-metric-parsers/chart-parsers/simple-xy-chart-parser';
import { AnalyticsMetadataCacheService } from './services/analytics-metadata-cache.service';
import { AnalyticsMetadataService } from './services/analytics-metadata.service';
import { AnalyticsService } from './services/analytics.service';
import { CubeApiService } from './services/cube-api.service';
import { CubeDataTransformer } from './services/cube-data-transformer.service';
import { CubeQueryBuilderService } from './services/cube-query-builder.service';
import { CubeQueryTranslatorService } from './services/cube-query-translator.service';
import { QueryRunnerService } from './services/query-runner.service';
import { CHART_PARSERS } from './tokens/chart-parsers.token';
import { CUBE_DATA_TRANSFORMER_CHAIN } from './tokens/cube-data-transformer-chain.token';
import { CUBE_METRIC_PARSER_STRATEGIES } from './tokens/cube-metric-parser-strategies.token';
import { AnalyticsVisualizationType } from './types/analytics-metric-payload';
import { ICubeMetricParser } from './contracts/cube-metric-parser.contract';
import { CubeMetricParserService } from './services/cube-metric-parser.service';
import { KpiMetricParser } from './cube-metric-parsers/kpi-metric-parser';
import { TableMetricParser } from './cube-metric-parsers/table-metric-parser';
import { CurrencyTransformer } from './cube-data-transformers/currency-transformer';
import { RoundNumericValuesTransformer } from './cube-data-transformers/round-numeric-values-transformer';

@Module({
  controllers: [AnalyticsController],
  imports: [],
  providers: [
    AnalyticsService,
    AnalyticsMetadataCacheService,
    AnalyticsMetadataService,
    CubeApiService,
    CubeQueryTranslatorService,
    CubeQueryBuilderService,
    CubeDataTransformer,
    QueryRunnerService,
    DayOfWeekTransformer,
    CurrencyTransformer,
    RoundNumericValuesTransformer,
    CubeMetricParserService,
    PieChartParser,
    SimpleXYChartParser,
    PivotedXYChartParser,
    ChartMetricParser,
    KpiMetricParser,
    TableMetricParser,
    {
      provide: CUBE_DATA_TRANSFORMER_CHAIN,
      useFactory: (
        dayOfWeekTransformer: DayOfWeekTransformer,
        currencyTransformer: CurrencyTransformer,
        roundNumericValuesTransformer: RoundNumericValuesTransformer,
      ) => {
        dayOfWeekTransformer.setNext(roundNumericValuesTransformer);

        roundNumericValuesTransformer.setNext(currencyTransformer);

        return dayOfWeekTransformer;
      },
      inject: [
        DayOfWeekTransformer,
        CurrencyTransformer,
        RoundNumericValuesTransformer,
      ],
    },
    {
      provide: CHART_PARSERS,
      useFactory: (
        pieChartParser: PieChartParser,
        simpleXYChartParser: SimpleXYChartParser,
        pivotedXYChartParser: PivotedXYChartParser,
      ) => {
        return [pieChartParser, simpleXYChartParser, pivotedXYChartParser];
      },
      inject: [PieChartParser, SimpleXYChartParser, PivotedXYChartParser],
    },
    {
      provide: CUBE_METRIC_PARSER_STRATEGIES,
      useFactory: (
        chartMetricParser: ChartMetricParser,
        kpiMetricParser: KpiMetricParser,
        tableMetricParser: TableMetricParser,
      ) => {
        return new Map<AnalyticsVisualizationType, ICubeMetricParser<unknown>>([
          ['area', chartMetricParser],
          ['bar', chartMetricParser],
          ['line', chartMetricParser],
          ['pie', chartMetricParser],
          ['kpi', kpiMetricParser],
          ['table', tableMetricParser],
        ]);
      },
      inject: [ChartMetricParser, KpiMetricParser, TableMetricParser],
    },
  ],
})
export class AnalyticsModule {}
