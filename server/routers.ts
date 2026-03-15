import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  getProducts,
  getProductById,
  searchProducts,
  getCartItems,
  addToCart,
  removeFromCart,
  updateCartItem,
  clearCart,
  createOrder,
  getOrdersByUserId,
  getOrderById,
  getOrderItems,
} from "./db";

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

  // Product routes
  products: router({
    list: publicProcedure
      .input(z.object({
        limit: z.number().default(20),
        offset: z.number().default(0),
      }))
      .query(async ({ input }) => {
        return await getProducts(input.limit, input.offset);
      }),

    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return await getProductById(input);
      }),

    search: publicProcedure
      .input(z.object({
        query: z.string().optional(),
        category: z.string().optional(),
        limit: z.number().default(20),
        offset: z.number().default(0),
      }))
      .query(async ({ input }) => {
        return await searchProducts(input.query || "", input.category, input.limit, input.offset);
      }),
  }),

  // Cart routes
  cart: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      return await getCartItems(ctx.user.id);
    }),

    add: protectedProcedure
      .input(z.object({
        productId: z.number(),
        quantity: z.number().min(1),
      }))
      .mutation(async ({ ctx, input }) => {
        return await addToCart(ctx.user.id, input.productId, input.quantity);
      }),

    remove: protectedProcedure
      .input(z.number())
      .mutation(async ({ ctx, input }) => {
        return await removeFromCart(ctx.user.id, input);
      }),

    update: protectedProcedure
      .input(z.object({
        productId: z.number(),
        quantity: z.number().min(0),
      }))
      .mutation(async ({ ctx, input }) => {
        if (input.quantity === 0) {
          return await removeFromCart(ctx.user.id, input.productId);
        }
        return await updateCartItem(ctx.user.id, input.productId, input.quantity);
      }),

    clear: protectedProcedure.mutation(async ({ ctx }) => {
      return await clearCart(ctx.user.id);
    }),
  }),

  // Order routes
  orders: router({
    create: protectedProcedure
      .input(z.object({
        items: z.array(z.object({
          productId: z.number(),
          quantity: z.number(),
          price: z.union([z.string(), z.number()]),
        })),
        totalAmount: z.union([z.string(), z.number()]),
      }))
      .mutation(async ({ ctx, input }) => {
        const result = await createOrder(ctx.user.id, input.totalAmount, input.items);
        // Clear cart after order
        await clearCart(ctx.user.id);
        return result;
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      return await getOrdersByUserId(ctx.user.id);
    }),

    getById: protectedProcedure
      .input(z.number())
      .query(async ({ ctx, input }) => {
        const order = await getOrderById(input);
        if (!order || order.userId !== ctx.user.id) {
          throw new Error("Order not found or unauthorized");
        }
        const items = await getOrderItems(input);
        return { order, items };
      }),
  }),
});

export type AppRouter = typeof appRouter;
