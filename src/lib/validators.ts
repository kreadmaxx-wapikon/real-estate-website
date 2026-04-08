import { z } from "zod";

export const adminLoginSchema = z.object({
  username: z.string().min(3).max(64),
  password: z.string().min(6).max(128),
});

const amenitiesInputSchema = z
  .union([
    z.array(z.string().min(1).max(60)).default([]),
    z.string().min(1).max(500),
  ])
  .transform((v) => {
    if (Array.isArray(v)) return v;
    // Allow comma separated amenities in case admin UI submits string.
    return v
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  });

export const propertyCreateSchema = z.object({
  title: z.string().min(3).max(120),
  description: z.string().min(10).max(2000),
  price: z.coerce.number().positive(),
  location: z.string().min(2).max(120),
  type: z.string().min(2).max(60),
  amenities: amenitiesInputSchema,
  imageUrls: z.array(z.string().url()).optional().default([]),
});

export const propertyUpdateSchema = propertyCreateSchema.partial().extend({
  title: z.string().min(3).max(120).optional(),
  description: z.string().min(10).max(2000).optional(),
  price: z.coerce.number().positive().optional(),
  location: z.string().min(2).max(120).optional(),
  type: z.string().min(2).max(60).optional(),
  amenities: amenitiesInputSchema.optional(),
  imageUrls: z.array(z.string().url()).optional(),
});

export const inquiryCreateSchema = z.object({
  name: z.string().min(2).max(80),
  phone: z
    .string()
    .min(8)
    .max(18)
    .regex(/^[0-9+() -]+$/, "Phone can contain digits and +() - only"),
  message: z.string().min(10).max(2000),
  propertyId: z.coerce.number().int().positive().optional(),
});

export const propertiesQuerySchema = z.object({
  location: z.string().min(1).max(120).optional(),
  minPrice: z.coerce.number().positive().optional(),
  maxPrice: z.coerce.number().positive().optional(),
  type: z.string().min(1).max(60).optional(),
  sort: z
    .enum(["latest", "price_asc", "price_desc"])
    .optional()
    .default("latest"),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(50).default(12),
});

export const businessInfoSchema = z.object({
  name: z.string().min(2).max(120),
  phone: z.string().min(8).max(20),
  address: z.string().min(5).max(250),
  logoUrl: z.string().url().optional().nullable(),
});

