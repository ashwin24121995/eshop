import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { createRequire } from "module";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createUser, getUserByEmail, getUserById } from "./db";
import { hashPassword, comparePassword, createToken, verifyToken } from "./auth";
import { parseCookies, serializeCookie } from "./cookieUtils";
import { 
  getAllCategories, 
  getAllProducts, 
  getProductsByCategory, 
  getProductBySlug,
  getFeaturedProducts,
  searchProducts,
  getCartItems,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  createOrder,
  getOrderById,
  getUserOrders,
  getAllOrders,
  updateOrderStatus
} from "./db";

const COOKIE_NAME = "auth_token";

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    register: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          password: z.string().min(6),
          name: z.string().min(1),
          phone: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const existingUser = await getUserByEmail(input.email);
        if (existingUser) {
          throw new TRPCError({
            code: "CONFLICT",
            message: "User with this email already exists",
          });
        }

        const hashedPassword = await hashPassword(input.password);

        await createUser({
          email: input.email,
          password: hashedPassword,
          name: input.name,
          phone: input.phone || null,
          role: "user",
        });

        const user = await getUserByEmail(input.email);
        if (!user) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to create user",
          });
        }

        const token = await createToken(user.id, user.email);

        ctx.res.setHeader(
          "Set-Cookie",
          serializeCookie(COOKIE_NAME, token, {
            httpOnly: true,
            secure: ctx.req.protocol === "https",
            sameSite: ctx.req.protocol === "https" ? "none" : "lax",
            maxAge: 60 * 60 * 24 * 7,
            path: "/",
          })
        );

        return {
          success: true,
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          },
        };
      }),

    login: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          password: z.string(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const user = await getUserByEmail(input.email);
        if (!user) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Invalid email or password",
          });
        }

        const isValid = await comparePassword(input.password, user.password);
        if (!isValid) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Invalid email or password",
          });
        }

        const token = await createToken(user.id, user.email);

        ctx.res.setHeader(
          "Set-Cookie",
          serializeCookie(COOKIE_NAME, token, {
            httpOnly: true,
            secure: ctx.req.protocol === "https",
            sameSite: ctx.req.protocol === "https" ? "none" : "lax",
            maxAge: 60 * 60 * 24 * 7,
            path: "/",
          })
        );

        return {
          success: true,
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          },
        };
      }),

    me: publicProcedure.query(async ({ ctx }) => {
      const cookies = parseCookies(ctx.req.headers.cookie || "");
      const token = cookies[COOKIE_NAME];

      if (!token) {
        return null;
      }

      const payload = await verifyToken(token);
      if (!payload) {
        return null;
      }

      const user = await getUserById(payload.userId);
      if (!user) {
        return null;
      }

      return {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      };
    }),

    logout: publicProcedure.mutation(({ ctx }) => {
      ctx.res.setHeader(
        "Set-Cookie",
        serializeCookie(COOKIE_NAME, "", {
          httpOnly: true,
          secure: ctx.req.protocol === "https",
          sameSite: ctx.req.protocol === "https" ? "none" : "lax",
          maxAge: -1,
          path: "/",
        })
      );
      return { success: true };
    }),
  }),

  categories: router({
    list: publicProcedure.query(async () => {
      return await getAllCategories();
    }),
  }),

  products: router({
    list: publicProcedure
      .input(
        z.object({
          categoryId: z.number().optional(),
          search: z.string().optional(),
          featured: z.boolean().optional(),
        }).optional()
      )
      .query(async ({ input }) => {
        if (input?.featured) {
          return await getFeaturedProducts();
        }
        if (input?.search) {
          return await searchProducts(input.search);
        }
        if (input?.categoryId) {
          return await getProductsByCategory(input.categoryId);
        }
        return await getAllProducts();
      }),

    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const product = await getProductBySlug(input.slug);
        if (!product) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Product not found",
          });
        }
        return product;
      }),
  }),

  cart: router({
    get: publicProcedure.query(async ({ ctx }) => {
      const cookies = parseCookies(ctx.req.headers.cookie || "");
      const token = cookies[COOKIE_NAME];
      
      if (!token) {
        return [];
      }

      const payload = await verifyToken(token);
      if (!payload) {
        return [];
      }

      return await getCartItems(payload.userId);
    }),

    add: publicProcedure
      .input(
        z.object({
          productId: z.number(),
          quantity: z.number().min(1),
          selectedSize: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const cookies = parseCookies(ctx.req.headers.cookie || "");
        const token = cookies[COOKIE_NAME];
        
        if (!token) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Please login to add items to cart",
          });
        }

        const payload = await verifyToken(token);
        if (!payload) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Invalid session",
          });
        }

        await addToCart(payload.userId, input.productId, input.quantity, input.selectedSize);
        return { success: true };
      }),

    update: publicProcedure
      .input(
        z.object({
          cartItemId: z.number(),
          quantity: z.number().min(1),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const cookies = parseCookies(ctx.req.headers.cookie || "");
        const token = cookies[COOKIE_NAME];
        
        if (!token) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Please login",
          });
        }

        const payload = await verifyToken(token);
        if (!payload) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Invalid session",
          });
        }

        await updateCartItem(input.cartItemId, input.quantity);
        return { success: true };
      }),

    remove: publicProcedure
      .input(z.object({ cartItemId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        const cookies = parseCookies(ctx.req.headers.cookie || "");
        const token = cookies[COOKIE_NAME];
        
        if (!token) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Please login",
          });
        }

        const payload = await verifyToken(token);
        if (!payload) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Invalid session",
          });
        }

        await removeFromCart(input.cartItemId);
        return { success: true };
      }),

    clear: publicProcedure.mutation(async ({ ctx }) => {
      const cookies = parseCookies(ctx.req.headers.cookie || "");
      const token = cookies[COOKIE_NAME];
      
      if (!token) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Please login",
        });
      }

      const payload = await verifyToken(token);
      if (!payload) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid session",
        });
      }

      await clearCart(payload.userId);
      return { success: true };
    }),
  }),

  orders: router({
    create: publicProcedure
      .input(
        z.object({
          items: z.array(
            z.object({
              productId: z.number(),
              quantity: z.number(),
              price: z.string(),
              selectedSize: z.string().optional(),
            })
          ),
          deliveryAddress: z.object({
            name: z.string(),
            phone: z.string(),
            addressLine1: z.string(),
            addressLine2: z.string().optional(),
            city: z.string(),
            state: z.string(),
            pincode: z.string(),
          }),
          guestEmail: z.string().email().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const cookies = parseCookies(ctx.req.headers.cookie || "");
        const token = cookies[COOKIE_NAME];
        
        let userId: number | null = null;
        
        if (token) {
          const payload = await verifyToken(token);
          if (payload) {
            userId = payload.userId;
          }
        }

        const orderId = await createOrder({
          userId,
          items: input.items,
          deliveryAddress: input.deliveryAddress,
          guestEmail: input.guestEmail,
        });

        if (userId) {
          await clearCart(userId);
        }

        return { success: true, orderId };
      }),

    getById: publicProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ input, ctx }) => {
        const order = await getOrderById(input.orderId);
        if (!order) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Order not found",
          });
        }
        return order;
      }),

    myOrders: publicProcedure.query(async ({ ctx }) => {
      const cookies = parseCookies(ctx.req.headers.cookie || "");
      const token = cookies[COOKIE_NAME];
      
      if (!token) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Please login",
        });
      }

      const payload = await verifyToken(token);
      if (!payload) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid session",
        });
      }

      return await getUserOrders(payload.userId);
    }),

    // Admin only
    all: publicProcedure.query(async ({ ctx }) => {
      const cookies = parseCookies(ctx.req.headers.cookie || "");
      const token = cookies[COOKIE_NAME];
      
      if (!token) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Please login",
        });
      }

      const payload = await verifyToken(token);
      if (!payload) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid session",
        });
      }

      const user = await getUserById(payload.userId);
      if (!user || user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Admin access required",
        });
      }

      return await getAllOrders();
    }),

    updateStatus: publicProcedure
      .input(
        z.object({
          orderId: z.number(),
          status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const cookies = parseCookies(ctx.req.headers.cookie || "");
        const token = cookies[COOKIE_NAME];
        
        if (!token) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Please login",
          });
        }

        const payload = await verifyToken(token);
        if (!payload) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Invalid session",
          });
        }

        const user = await getUserById(payload.userId);
        if (!user || user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Admin access required",
          });
        }

        await updateOrderStatus(input.orderId, input.status);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
