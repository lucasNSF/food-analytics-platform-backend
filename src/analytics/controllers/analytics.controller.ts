import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AnalyticsService } from '../services/analytics.service';
import { CreateMetricDTO } from '../dtos/create-metric.dto';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('meta')
  async getMetadata() {
    const metadata = await this.analyticsService.getMetadata();

    return { metadata };
  }

  @Get('meta/distinct-values')
  async getDistinctValues(@Query('attribute') attribute: string) {
    const metadata = await this.analyticsService.getDistinctValuesOf(attribute);
    return { metadata };
  }

  @Get('prebuilt-reports')
  getPrebuiltReports() {
    const reports = this.analyticsService.getPrebuiltReportContexts();

    return { reports };
  }

  @Post()
  async createMetric(@Body() body: CreateMetricDTO) {
    const result = await this.analyticsService.generateMetric(body);

    return { metric: result };
  }
}
