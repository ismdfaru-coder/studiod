import { z } from "zod";
import { insertConversionSchema, conversions } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  conversions: {
    list: {
      method: "GET" as const,
      path: "/api/conversions" as const,
      responses: {
        200: z.array(z.custom<typeof conversions.$inferSelect>()),
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/conversions/:id" as const,
      responses: {
        200: z.custom<typeof conversions.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: "POST" as const,
      path: "/api/conversions" as const,
      input: insertConversionSchema,
      responses: {
        201: z.custom<typeof conversions.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    download: {
      method: "GET" as const,
      path: "/api/conversions/:id/download" as const,
      responses: {
        200: z.any(), // File stream
        404: errorSchemas.notFound,
        400: z.object({ message: z.string() })
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type ConversionInput = z.infer<typeof api.conversions.create.input>;
