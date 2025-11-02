import { Injectable } from '@nestjs/common';
import { ICubeMetricParser } from '../contracts/cube-metric-parser.contract';
import { TableData } from '../types/table-data';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';
import { CubeResponseData } from '../types/cube-response-data';

@Injectable()
export class TableMetricParser implements ICubeMetricParser<TableData> {
  validate(props: {
    payload: Pick<
      AnalyticsMetricPayload,
      'dimensions' | 'metrics' | 'visualizationType'
    >;
    data: CubeResponseData['data'];
  }): boolean {
    const { dimensions, metrics, visualizationType } = props.payload;

    if (visualizationType !== 'table') return false;

    const hasDimensions = !!dimensions && dimensions.length > 0;
    const hasMeasures = !!metrics && metrics.length > 0;

    return hasDimensions || hasMeasures;
  }

  parseData(props: {
    payload: Required<
      Pick<
        AnalyticsMetricPayload,
        'dimensions' | 'metrics' | 'visualizationType'
      >
    >;
    data: CubeResponseData['data'];
  }): TableData {
    const { dimensions, metrics } = props.payload;
    const { data } = props;

    const allColumns = [...dimensions, ...metrics];

    const headerRow: string[] = allColumns.map((column) => column.label);
    const headers: string[][] = [headerRow];

    const columnKeys = allColumns.map((column) => column.attribute);

    const content = data.map((row) => {
      return columnKeys.map((key) => row[key]);
    });

    return { headers, content };
  }
}
