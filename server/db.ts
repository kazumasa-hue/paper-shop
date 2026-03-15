import { eq, gte, lte, isNull } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  companies,
  InsertCompany,
  pricingTiers,
  companyPricing,
  products,
  productSpecs,
  productImages,
  inventory,
  quotations,
  InsertQuotation,
  quotationItems,
  orders,
  InsertOrder,
  orderItems,
  sampleRequests,
  InsertSampleRequest,
  invoices,
  InsertInvoice,
} from "../drizzle/schema";
import { ENV } from './_core/env';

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

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ Company Management ============

export async function getCompanyById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(companies).where(eq(companies.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getCompanyByIdWithPricingTier(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(companies)
    .leftJoin(pricingTiers, eq(companies.pricingTierId, pricingTiers.id))
    .where(eq(companies.id, id))
    .limit(1);
  if (result.length === 0) return undefined;
  return {
    company: result[0].companies,
    pricingTier: result[0].pricing_tiers,
  };
}

export async function createCompany(data: InsertCompany) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(companies).values(data);
  return result;
}

export async function updateCompanyStatus(
  id: number,
  status: "pending" | "approved" | "rejected" | "suspended",
  approvedBy?: number
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db
    .update(companies)
    .set({
      status,
      approvedAt: status === "approved" ? new Date() : undefined,
      approvedBy,
    })
    .where(eq(companies.id, id));
}

export async function getPendingCompanies() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(companies).where(eq(companies.status, "pending"));
}

// ============ Product Management ============

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getProductWithSpecs(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(products)
    .leftJoin(productSpecs, eq(products.id, productSpecs.productId))
    .leftJoin(inventory, eq(products.id, inventory.productId))
    .where(eq(products.id, id))
    .limit(1);
  if (result.length === 0) return undefined;
  return {
    product: result[0].products,
    specs: result[0].product_specs,
    inventory: result[0].inventory,
  };
}

export async function searchProducts(filters?: {
  category?: string;
  usage?: string;
  color?: string;
  texture?: string;
  isActive?: boolean;
}) {
  const db = await getDb();
  if (!db) return [];
  const conditions: any[] = [];
  if (filters?.category) conditions.push(eq(products.category, filters.category));
  if (filters?.usage) conditions.push(eq(products.usage, filters.usage));
  if (filters?.color) conditions.push(eq(products.color, filters.color));
  if (filters?.texture) conditions.push(eq(products.texture, filters.texture));
  if (filters?.isActive !== undefined) conditions.push(eq(products.isActive, filters.isActive));
  
  if (conditions.length === 0) {
    return db.select().from(products);
  }
  return db.select().from(products).where(conditions.length === 1 ? conditions[0] : conditions);
}

export async function getProductImages(productId: number) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(productImages)
    .where(eq(productImages.productId, productId))
    .orderBy(productImages.displayOrder);
}

// ============ Pricing Management ============

export async function getCompanyPriceForProduct(companyId: number, productId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(companyPricing)
    .where(
      eq(companyPricing.companyId, companyId) &&
      eq(companyPricing.productId, productId)
    )
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============ Quotation Management ============

export async function createQuotation(data: InsertQuotation) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(quotations).values(data);
  return result;
}

export async function getQuotationById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(quotations).where(eq(quotations.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getQuotationsByCompany(companyId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(quotations).where(eq(quotations.companyId, companyId));
}

export async function getQuotationItems(quotationId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(quotationItems).where(eq(quotationItems.quotationId, quotationId));
}

// ============ Order Management ============

export async function createOrder(data: InsertOrder) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(orders).values(data);
  return result;
}

export async function getOrderById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getOrdersByCompany(companyId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(orders).where(eq(orders.companyId, companyId));
}

export async function getOrderItems(orderId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
}

// ============ Sample Requests ============

export async function createSampleRequest(data: InsertSampleRequest) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(sampleRequests).values(data);
  return result;
}

export async function getSampleRequestsByCompany(companyId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(sampleRequests).where(eq(sampleRequests.companyId, companyId));
}

// ============ Invoice Management ============

export async function createInvoice(data: InsertInvoice) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(invoices).values(data);
  return result;
}

export async function getInvoicesByOrder(orderId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(invoices).where(eq(invoices.orderId, orderId));
}
