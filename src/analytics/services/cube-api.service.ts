import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosResponse } from 'axios';
import { Observable } from 'rxjs';
import { CubeApiMetaResponse } from '../types/cube-api-meta-response';
import { CubeApiQuery } from '../types/cube-api-query';
import { CubeResponseData } from '../types/cube-response-data';

@Injectable()
export class CubeApiService {
  private API_URL: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.API_URL = this.configService.get<string>('CUBE_URL')!;
  }

  getMetaInformation(): Observable<AxiosResponse<CubeApiMetaResponse>> {
    return this.httpService.get<CubeApiMetaResponse>(
      `${this.API_URL}/cubejs-api/v1/meta`,
    );
  }

  loadAnalyticsQuery(
    query: CubeApiQuery,
  ): Observable<AxiosResponse<CubeResponseData>> {
    return this.httpService.post<CubeResponseData>(
      `${this.API_URL}/cubejs-api/v1/load`,
      {
        query,
      },
    );
  }
}
