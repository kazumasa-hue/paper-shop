import { decimal, int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, date, foreignKey } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  companyId: int("companyId"),
  department: varchar("department", { length: 255 }),
  position: varchar("position", { length: 255 }),
  isCompanyAdmin: boolean("isCompanyAdmin").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ============ Companies & Pricing ============

export const pricingTiers = mysqlTable("pricing_tiers", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  discountRate: decimal("discountRate", { precision: 5, scale: 2 }).default("0"),
  minAnnualVolume: decimal("minAnnualVolume", { precision: 15, scale: 2 }).default("0"),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PricingTier = typeof pricingTiers.$inferSelect;
export type InsertPricingTier = typeof pricingTiers.$inferInsert;

export const companies = mysqlTable("companies", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  industry: varchar("industry", { length: 100 }),
  registrationNumber: varchar("registrationNumber", { length: 50 }),
  address: text("address"),
  phone: varchar("phone", { length: 20 }),
  website: varchar("website", { length: 255 }),
  status: mysqlEnum("status", ["pending", "approved", "rejected", "suspended"]).default("pending"),
  pricingTierId: int("pricingTierId"),
  approvedAt: timestamp("approvedAt"),
  approvedBy: int("approvedBy"),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Company = typeof companies.$inferSelect;
export type InsertCompany = typeof companies.$inferInsert;

export const companyPricing = mysqlTable("company_pricing", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  productId: int("productId").notNull(),
  customPrice: decimal("customPrice", { precision: 15, scale: 2 }),
  minOrderQuantity: int("minOrderQuantity"),
  validFrom: date("validFrom"),
  validUntil: date("validUntil"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CompanyPricing = typeof companyPricing.$inferSelect;
export type InsertCompanyPricing = typeof companyPricing.$inferInsert;

// ============ Products ============

export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  sku: varchar("sku", { length: 50 }).notNull().unique(),
  description: text("description"),
  basePrice: decimal("basePrice", { precision: 15, scale: 2 }).notNull(),
  category: varchar("category", { length: 100 }),
  usage: varchar("usage", { length: 100 }),
  color: varchar("color", { length: 100 }),
  texture: varchar("texture", { length: 100 }),
  environmentalCertification: varchar("environmentalCertification", { length: 100 }),
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

export const productSpecs = mysqlTable("product_specs", {
  id: int("id").autoincrement().primaryKey(),
  productId: int("productId").notNull().unique(),
  basisWeight: decimal("basisWeight", { precision: 8, scale: 2 }),
  connectingWeight46: decimal("connectingWeight46", { precision: 8, scale: 2 }),
  connectingWeightKiku: decimal("connectingWeightKiku", { precision: 8, scale: 2 }),
  connectingWeightA: decimal("connectingWeightA", { precision: 8, scale: 2 }),
  thickness: decimal("thickness", { precision: 8, scale: 2 }),
  standardSize: varchar("standardSize", { length: 100 }),
  flowDirection: mysqlEnum("flowDirection", ["T", "Y"]),
  packagingUnit: int("packagingUnit"),
  surfaceFinish: varchar("surfaceFinish", { length: 100 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ProductSpec = typeof productSpecs.$inferSelect;
export type InsertProductSpec = typeof productSpecs.$inferInsert;

export const productImages = mysqlTable("product_images", {
  id: int("id").autoincrement().primaryKey(),
  productId: int("productId").notNull(),
  imageUrl: text("imageUrl").notNull(),
  displayOrder: int("displayOrder").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ProductImage = typeof productImages.$inferSelect;
export type InsertProductImage = typeof productImages.$inferInsert;

export const inventory = mysqlTable("inventory", {
  id: int("id").autoincrement().primaryKey(),
  productId: int("productId").notNull().unique(),
  quantity: int("quantity").default(0),
  warehouseLocation: varchar("warehouseLocation", { length: 100 }),
  lastUpdated: timestamp("lastUpdated").defaultNow().onUpdateNow(),
});

export type Inventory = typeof inventory.$inferSelect;
export type InsertInventory = typeof inventory.$inferInsert;

// ============ Quotations & Orders ============

export const quotations = mysqlTable("quotations", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  quotationNumber: varchar("quotationNumber", { length: 50 }).notNull().unique(),
  status: mysqlEnum("status", ["draft", "submitted", "quoted", "accepted", "rejected", "expired"]).default("draft"),
  subtotal: decimal("subtotal", { precision: 15, scale: 2 }).default("0"),
  tax: decimal("tax", { precision: 15, scale: 2 }).default("0"),
  total: decimal("total", { precision: 15, scale: 2 }).default("0"),
  shippingCost: decimal("shippingCost", { precision: 15, scale: 2 }).default("0"),
  notes: text("notes"),
  validUntil: date("validUntil"),
  submittedAt: timestamp("submittedAt"),
  quotedAt: timestamp("quotedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Quotation = typeof quotations.$inferSelect;
export type InsertQuotation = typeof quotations.$inferInsert;

export const quotationItems = mysqlTable("quotation_items", {
  id: int("id").autoincrement().primaryKey(),
  quotationId: int("quotationId").notNull(),
  productId: int("productId").notNull(),
  quantity: int("quantity").notNull(),
  quantityUnit: mysqlEnum("quantityUnit", ["連", "包", "パレット", "枚"]).default("連"),
  unitPrice: decimal("unitPrice", { precision: 15, scale: 2 }).notNull(),
  lineTotal: decimal("lineTotal", { precision: 15, scale: 2 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type QuotationItem = typeof quotationItems.$inferSelect;
export type InsertQuotationItem = typeof quotationItems.$inferInsert;

export const quotationCustomSpecs = mysqlTable("quotation_custom_specs", {
  id: int("id").autoincrement().primaryKey(),
  quotationId: int("quotationId").notNull(),
  quotationItemId: int("quotationItemId"),
  specType: varchar("specType", { length: 100 }),
  specValue: text("specValue"),
  additionalCost: decimal("additionalCost", { precision: 15, scale: 2 }).default("0"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type QuotationCustomSpec = typeof quotationCustomSpecs.$inferSelect;
export type InsertQuotationCustomSpec = typeof quotationCustomSpecs.$inferInsert;

export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  orderNumber: varchar("orderNumber", { length: 50 }).notNull().unique(),
  quotationId: int("quotationId"),
  status: mysqlEnum("status", ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"]).default("pending"),
  subtotal: decimal("subtotal", { precision: 15, scale: 2 }).default("0"),
  tax: decimal("tax", { precision: 15, scale: 2 }).default("0"),
  total: decimal("total", { precision: 15, scale: 2 }).default("0"),
  shippingCost: decimal("shippingCost", { precision: 15, scale: 2 }).default("0"),
  paymentMethod: mysqlEnum("paymentMethod", ["invoice", "bank_transfer", "credit_card"]),
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "paid", "overdue", "cancelled"]).default("pending"),
  notes: text("notes"),
  confirmedAt: timestamp("confirmedAt"),
  shippedAt: timestamp("shippedAt"),
  deliveredAt: timestamp("deliveredAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

export const orderItems = mysqlTable("order_items", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull(),
  productId: int("productId").notNull(),
  quantity: int("quantity").notNull(),
  quantityUnit: mysqlEnum("quantityUnit", ["連", "包", "パレット", "枚"]).default("連"),
  unitPrice: decimal("unitPrice", { precision: 15, scale: 2 }).notNull(),
  lineTotal: decimal("lineTotal", { precision: 15, scale: 2 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = typeof orderItems.$inferInsert;

export const orderShipping = mysqlTable("order_shipping", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull().unique(),
  shippingMethod: mysqlEnum("shippingMethod", ["standard", "pallet", "unick_truck"]).default("standard"),
  preferredShippingDate: date("preferredShippingDate"),
  deliveryAddress: text("deliveryAddress"),
  recipientName: varchar("recipientName", { length: 255 }),
  recipientPhone: varchar("recipientPhone", { length: 20 }),
  trackingNumber: varchar("trackingNumber", { length: 100 }),
  estimatedDeliveryDate: date("estimatedDeliveryDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type OrderShipping = typeof orderShipping.$inferSelect;
export type InsertOrderShipping = typeof orderShipping.$inferInsert;

// ============ Samples & Payments ============

export const sampleRequests = mysqlTable("sample_requests", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  productId: int("productId").notNull(),
  sampleType: mysqlEnum("sampleType", ["free", "paid"]).default("free"),
  quantity: int("quantity").default(1),
  status: mysqlEnum("status", ["pending", "approved", "shipped", "delivered", "rejected"]).default("pending"),
  shippingAddress: text("shippingAddress"),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SampleRequest = typeof sampleRequests.$inferSelect;
export type InsertSampleRequest = typeof sampleRequests.$inferInsert;

export const payments = mysqlTable("payments", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull(),
  method: mysqlEnum("method", ["invoice", "bank_transfer", "credit_card"]).notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  status: mysqlEnum("status", ["pending", "completed", "failed", "refunded"]).default("pending"),
  transactionId: varchar("transactionId", { length: 100 }),
  dueDate: date("dueDate"),
  paidAt: timestamp("paidAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;

export const invoices = mysqlTable("invoices", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull(),
  invoiceNumber: varchar("invoiceNumber", { length: 50 }).notNull().unique(),
  invoiceDate: date("invoiceDate"),
  dueDate: date("dueDate"),
  subtotal: decimal("subtotal", { precision: 15, scale: 2 }).default("0"),
  tax: decimal("tax", { precision: 15, scale: 2 }).default("0"),
  total: decimal("total", { precision: 15, scale: 2 }).default("0"),
  pdfUrl: text("pdfUrl"),
  status: mysqlEnum("status", ["draft", "issued", "paid", "overdue", "cancelled"]).default("draft"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Invoice = typeof invoices.$inferSelect;
export type InsertInvoice = typeof invoices.$inferInsert;