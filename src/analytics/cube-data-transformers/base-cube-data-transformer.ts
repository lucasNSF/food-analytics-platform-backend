import { ICubeDataTransformer } from '../contracts/cube-data-transformer.contract';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';

export abstract class BaseCubeDataTransformer implements ICubeDataTransformer {
  private nextTransformer: ICubeDataTransformer | null = null;

  setNext(transformer: ICubeDataTransformer) {
    this.nextTransformer = transformer;
  }

  async transform(
    cubeData: Record<string, string | number>,
    payload: AnalyticsMetricPayload,
  ): Promise<Record<string, string | number>> {
    if (this.nextTransformer) {
      return await this.nextTransformer.transform(cubeData, payload);
    }

    return cubeData;
  }
}
