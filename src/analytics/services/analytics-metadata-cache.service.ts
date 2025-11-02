import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { ReportMetadata } from '../types/report-metadata';

@Injectable()
export class AnalyticsMetadataCacheService {
  private readonly CACHE_METADATA_KEY = 'analytics_metadata';
  private readonly CACHE_METADATA_TTL_MS = 3_600_000; // 1 hour

  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {}

  async saveMetadataInCache(metadata: ReportMetadata[]) {
    await this.cacheManager.set(
      this.CACHE_METADATA_KEY,
      metadata,
      this.CACHE_METADATA_TTL_MS,
    );
  }

  async getMetadataFromCache() {
    return await this.cacheManager.get<ReportMetadata[]>(
      this.CACHE_METADATA_KEY,
    );
  }
}
