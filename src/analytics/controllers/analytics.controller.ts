import { Body, Controller, Get, Post } from '@nestjs/common';
import { AnalyticsService } from '../services/analytics.service';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('meta')
  async getMetadata() {
    const metadata = await this.analyticsService.getMetadata();

    return { metadata };
  }

  @Post()
  async createMetric(@Body() body: any) {
    const result = await this.analyticsService.generateMetric(body);

    return { metric: result };
  }
}
