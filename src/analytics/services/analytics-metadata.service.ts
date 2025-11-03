import { Injectable, NotFoundException } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { MemberData } from '../types/cube-api-meta-response';
import {
  MemberType,
  ReportMemberMetadata,
  ReportMetadata,
} from '../types/report-metadata';
import { CubeApiService } from './cube-api.service';
import { AnalyticsMetadataCacheService } from './analytics-metadata-cache.service';

@Injectable()
export class AnalyticsMetadataService {
  constructor(
    private readonly cubeApiService: CubeApiService,
    private readonly analyticsMetadataCacheService: AnalyticsMetadataCacheService,
  ) {}

  async getMetadata(): Promise<ReportMetadata[]> {
    const cachedMetadata =
      await this.analyticsMetadataCacheService.getMetadataFromCache();

    if (cachedMetadata) {
      return cachedMetadata;
    }

    const metadata: ReportMetadata[] = [];

    const response = await firstValueFrom(
      this.cubeApiService.getMetaInformation(),
    );

    const { cubes } = response.data;

    for (const dataModel of cubes) {
      if (!dataModel.public) continue;

      const reportMetadata: ReportMetadata = {
        reportContext: dataModel.name,
        title: dataModel.title,
        dimensions: this.mapMemberData(dataModel.dimensions),
        metrics: this.mapMemberData(dataModel.measures),
        defaultDateDimension: dataModel.meta?.default_date_dimension,
        meta: dataModel.meta,
      };

      metadata.push(reportMetadata);
    }

    await this.analyticsMetadataCacheService.saveMetadataInCache(metadata);

    return metadata;
  }

  async getDistinctValuesOf(field: string) {
    const { data: responseData } = await firstValueFrom(
      this.cubeApiService.loadAnalyticsQuery({
        dimensions: [field],
        limit: 100,
      }),
    );

    return responseData.data;
  }

  private mapMemberData(memberData: MemberData[]): ReportMemberMetadata[] {
    return memberData.reduce((memberMetadata: ReportMemberMetadata[], data) => {
      if (data.public) {
        memberMetadata.push({
          attribute: data.name,
          label: data.shortTitle,
          type: this.getMemberType(data.type),
          meta: data.meta,
        });
      }

      return memberMetadata;
    }, []);
  }

  private getMemberType(cubeType: string): MemberType {
    switch (cubeType) {
      case 'string':
        return 'string';
      case 'time':
        return 'date';
      case 'boolean':
        return 'boolean';
      case 'number':
      case 'number_agg':
      case 'count':
      case 'count_distinct':
      case 'count_distinct_approx':
      case 'sum':
      case 'avg':
      case 'min':
      case 'max':
        return 'number';
      default:
        throw new NotFoundException(`Not supported type for ${cubeType}.`);
    }
  }
}
