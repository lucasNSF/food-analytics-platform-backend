import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { CubeApiQuery } from '../types/cube-api-query';
import { CubeApiService } from './cube-api.service';
import { CubeDataTransformer } from './cube-data-transformer.service';

@Injectable()
export class QueryRunnerService {
  constructor(
    private readonly cubeApiService: CubeApiService,
    private readonly cubeDataTransformer: CubeDataTransformer,
  ) {}

  async runQuery(query: CubeApiQuery) {
    const response = await firstValueFrom(
      this.cubeApiService.loadAnalyticsQuery(query),
    );

    const { data: cubeResult } = response.data;

    const transformedData =
      await this.cubeDataTransformer.transformData(cubeResult);

    return transformedData;
  }
}
