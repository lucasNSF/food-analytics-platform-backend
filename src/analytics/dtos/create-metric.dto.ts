import { createZodDto } from 'nestjs-zod';
import z from 'zod';

const reportMemberMetadataSchema = z.object({
  attribute: z.string(),
  label: z.string(),
  type: z.enum(['string', 'number', 'boolean', 'date']),
  meta: z.record(z.string(), z.unknown()).optional(),
});

const dateGranularitySchema = z.enum([
  'hour',
  'day',
  'week',
  'month',
  'quarter',
  'year',
]);

const baseDimensionPayloadSchema = reportMemberMetadataSchema.omit({
  type: true,
});

const nonDateDimensionSchema = baseDimensionPayloadSchema.extend({
  type: z.enum(['string', 'number', 'boolean']),
});

const dateDimensionSchema = baseDimensionPayloadSchema.extend({
  type: z.enum(['date']),
  granularity: dateGranularitySchema,
});

const dimensionPayloadSchema = z.discriminatedUnion('type', [
  nonDateDimensionSchema,
  dateDimensionSchema,
]);

const prebuiltDateFilterSchema = z.enum([
  'today',
  'yesterday',
  'this week',
  'this month',
  'this quarter',
  'this year',
  'last 7 days',
  'last 30 days',
  'last week',
  'last month',
  'last quarter',
  'last year',
  'last 12 months',
]);

const customDateFilterSchema = z.object({
  gte: z.coerce.date(),
  lte: z.coerce.date(),
});

const schema = z.object({
  reportContext: z.string(),
  visualizationType: z
    .enum(['pie', 'bar', 'line', 'area', 'table', 'kpi'])
    .optional(),
  metrics: z.array(reportMemberMetadataSchema).optional(),
  dimensions: z.array(dimensionPayloadSchema).optional(),
  filters: z
    .array(
      z.object({
        member: z.string(),
        operator: z.string(),
        values: z.array(z.string()),
      }),
    )
    .optional(),
  dateFilter: z
    .object({
      filter: prebuiltDateFilterSchema.or(customDateFilterSchema),
      dimension: z.string(),
    })
    .optional(),
  order: z.record(z.string(), z.enum(['asc', 'desc'])).optional(),
  limit: z.number().min(1).max(100).optional(),
});

export class CreateMetricDTO extends createZodDto(schema) {}
