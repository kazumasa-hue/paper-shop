import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============ Company Management ============
  companies: router({
    getById: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getCompanyById(input);
      }),

    getByIdWithPricingTier: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getCompanyByIdWithPricingTier(input);
      }),

    getPending: protectedProcedure.query(async () => {
      return db.getPendingCompanies();
    }),

    create: publicProcedure
      .input(z.object({
        name: z.string().min(1),
        industry: z.string().optional(),
        registrationNumber: z.string().optional(),
        address: z.string().optional(),
        phone: z.string().optional(),
        website: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createCompany({
          ...input,
          status: "pending",
        });
      }),

    updateStatus: protectedProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(["pending", "approved", "rejected", "suspended"]),
      }))
      .mutation(async ({ input, ctx }) => {
        return db.updateCompanyStatus(input.id, input.status, ctx.user?.id);
      }),
  }),

  // ============ Product Management ============
  products: router({
    search: publicProcedure
      .input(z.object({
        category: z.string().optional(),
        usage: z.string().optional(),
        color: z.string().optional(),
        texture: z.string().optional(),
        isActive: z.boolean().optional(),
      }).optional())
      .query(async ({ input }) => {
        return db.searchProducts(input || {});
      }),

    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getProductById(input);
      }),

    getWithSpecs: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getProductWithSpecs(input);
      }),

    getImages: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getProductImages(input);
      }),
  }),

  // ============ Pricing Management ============
  pricing: router({
    getCompanyPrice: protectedProcedure
      .input(z.object({
        companyId: z.number(),
        productId: z.number(),
      }))
      .query(async ({ input }) => {
        return db.getCompanyPriceForProduct(input.companyId, input.productId);
      }),
  }),

  // ============ Quotation Management ============
  quotations: router({
    create: protectedProcedure
      .input(z.object({
        companyId: z.number(),
        quotationNumber: z.string(),
        validUntil: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createQuotation({
          ...input,
          status: "draft",
        });
      }),

    getById: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getQuotationById(input);
      }),

    getByCompany: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getQuotationsByCompany(input);
      }),

    getItems: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getQuotationItems(input);
      }),
  }),

  // ============ Order Management ============
  orders: router({
    create: protectedProcedure
      .input(z.object({
        companyId: z.number(),
        orderNumber: z.string(),
        quotationId: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createOrder({
          ...input,
          status: "pending",
        });
      }),

    getById: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getOrderById(input);
      }),

    getByCompany: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getOrdersByCompany(input);
      }),

    getItems: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getOrderItems(input);
      }),
  }),

  // ============ Sample Requests ============
  samples: router({
    create: protectedProcedure
      .input(z.object({
        companyId: z.number(),
        productId: z.number(),
        sampleType: z.enum(["free", "paid"]),
        quantity: z.number().default(1),
        shippingAddress: z.string().optional(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createSampleRequest({
          ...input,
          status: "pending",
        });
      }),

    getByCompany: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getSampleRequestsByCompany(input);
      }),
  }),

  // ============ Invoice Management ============
  invoices: router({
    create: protectedProcedure
      .input(z.object({
        orderId: z.number(),
        invoiceNumber: z.string(),
        invoiceDate: z.date().optional(),
        dueDate: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createInvoice({
          ...input,
          status: "draft",
        });
      }),

    getByOrder: protectedProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return db.getInvoicesByOrder(input);
      }),
  }),
});

export type AppRouter = typeof appRouter;
