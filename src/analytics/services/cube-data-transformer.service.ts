import { Inject, Injectable } from '@nestjs/common';
import { CubeResponseData } from '../types/cube-response-data';
import { CUBE_DATA_TRANSFORMER_CHAIN } from '../tokens/cube-data-transformer-chain.token';
import type { ICubeDataTransformer } from '../contracts/cube-data-transformer.contract';
import { AnalyticsMetricPayload } from '../types/analytics-metric-payload';

@Injectable()
export class CubeDataTransformer {
  constructor(
    @Inject(CUBE_DATA_TRANSFORMER_CHAIN)
    private readonly transformerChain: ICubeDataTransformer,
  ) {}

  async transformData(
    cubeData: CubeResponseData['data'],
    payload: AnalyticsMetricPayload,
  ): Promise<CubeResponseData['data']> {
    const promises = cubeData.map(async (data) => {
      return await this.transformerChain.transform(data, payload);
    });

    const transformedData = await Promise.all(promises);

    return transformedData;
  }
}
