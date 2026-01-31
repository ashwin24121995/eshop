import { eq, desc, like, or } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, User, users, categories, products, cartItems, orders, orderItems } from "../drizzle/schema";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function createUser(user: InsertUser) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.insert(users).values(user);
  return result;
}

export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Stub functions for Manus OAuth SDK compatibility (not used in custom auth)
// These functions return undefined/do nothing since we use custom email/password auth
export async function getUserByOpenId(openId: string): Promise<(User & { openId?: string }) | undefined> {
  // Not used - custom auth doesn't use openId
  return undefined;
}

export async function upsertUser(user: any): Promise<void> {
  // Not used - custom auth uses createUser instead
  return Promise.resolve();
}

// Category functions
export async function getAllCategories() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(categories);
}

// Product functions
export async function getAllProducts() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(products).orderBy(desc(products.createdAt));
}

export async function getProductsByCategory(categoryId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(products).where(eq(products.categoryId, categoryId));
}

export async function getProductBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getFeaturedProducts() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(products).where(eq(products.featured, true));
}

export async function searchProducts(query: string) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(products).where(
    or(
      like(products.name, `%${query}%`),
      like(products.description, `%${query}%`)
    )
  );
}

// Cart functions
export async function getCartItems(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const items = await db
    .select({
      id: cartItems.id,
      userId: cartItems.userId,
      productId: cartItems.productId,
      quantity: cartItems.quantity,
      size: cartItems.size,
      createdAt: cartItems.createdAt,
      product: products,
    })
    .from(cartItems)
    .leftJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.userId, userId));
  
  return items;
}

export async function addToCart(userId: number, productId: number, quantity: number, selectedSize?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Check if item already exists in cart
  const existing = await db
    .select()
    .from(cartItems)
    .where(eq(cartItems.userId, userId));
  
  if (existing.length > 0) {
    // Update quantity
    await db
      .update(cartItems)
      .set({ quantity: existing[0].quantity + quantity })
      .where(eq(cartItems.id, existing[0].id));
  } else {
    // Insert new item
    await db.insert(cartItems).values({
      userId,
      productId,
      quantity,
      size: selectedSize || null,
    });
  }
}

export async function updateCartItem(cartItemId: number, quantity: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(cartItems).set({ quantity }).where(eq(cartItems.id, cartItemId));
}

export async function removeFromCart(cartItemId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(cartItems).where(eq(cartItems.id, cartItemId));
}

export async function clearCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(cartItems).where(eq(cartItems.userId, userId));
}

// Order functions
export async function createOrder(data: {
  userId: number | null;
  items: Array<{ productId: number; quantity: number; price: string; selectedSize?: string }>;
  deliveryAddress: any;
  guestEmail?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Calculate total
  const total = data.items.reduce((sum, item) => {
    return sum + parseFloat(item.price) * item.quantity;
  }, 0);
  
  // Generate order number
  const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  
  // Create order
  const orderResult = await db.insert(orders).values({
    userId: data.userId,
    orderNumber,
    customerName: data.deliveryAddress.name,
    customerEmail: data.guestEmail || data.deliveryAddress.email || "",
    customerPhone: data.deliveryAddress.phone,
    shippingAddress: JSON.stringify(data.deliveryAddress),
    totalAmount: total.toFixed(2),
    status: "pending",
    paymentMethod: "cod",
  });
  
  const orderId = Number(orderResult[0].insertId);
  
  // Create order items
  for (const item of data.items) {
    // Get product details
    const product = await db.select().from(products).where(eq(products.id, item.productId)).limit(1);
    const productData = product[0];
    
    const subtotal = parseFloat(item.price) * item.quantity;
    
    await db.insert(orderItems).values({
      orderId,
      productId: item.productId,
      productName: productData?.name || "",
      productImage: productData?.images ? JSON.parse(productData.images as string)[0] : null,
      quantity: item.quantity,
      size: item.selectedSize || null,
      price: item.price,
      subtotal: subtotal.toFixed(2),
    });
  }
  
  return orderId;
}

export async function getOrderById(orderId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const order = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
  if (order.length === 0) return undefined;
  
  const items = await db
    .select({
      id: orderItems.id,
      productId: orderItems.productId,
      productName: orderItems.productName,
      productImage: orderItems.productImage,
      quantity: orderItems.quantity,
      size: orderItems.size,
      price: orderItems.price,
      subtotal: orderItems.subtotal,
    })
    .from(orderItems)
    .where(eq(orderItems.orderId, orderId));
  
  return {
    ...order[0],
    items,
  };
}

export async function getUserOrders(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
}

export async function getAllOrders() {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(orders).orderBy(desc(orders.createdAt));
}

export async function updateOrderStatus(orderId: number, status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(orders).set({ status }).where(eq(orders.id, orderId));
}
