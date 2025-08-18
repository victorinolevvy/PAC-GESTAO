import { z } from 'zod';

export const createProvinceSchema = z.object({
  body: z.object({
    name: z.string().min(3, 'Province name must be at least 3 characters long'),
  }),
});

export const updateProvinceSchema = z.object({
  body: z.object({
    name: z.string().min(3, 'Province name must be at least 3 characters long').optional(),
  }),
  params: z.object({
    id: z.string().regex(/^\d+$/, 'ID must be a number'),
  }),
});

export const provinceIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, 'ID must be a number'),
  }),
});
