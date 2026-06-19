import {
  pgTable,
  serial,
  integer,
  varchar,
  text,
  timestamp,
  boolean,
  decimal,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";

export const kycStatusEnum = pgEnum("kyc_status", ["Verified", "Pending", "Rejected"]);
export const purchaseStatusEnum = pgEnum("purchase_status", ["Logged", "Verified", "Paid"]);
export const ticketStatusEnum = pgEnum("ticket_status", ["Open", "InProgress", "Resolved"]);
export const ticketCategoryEnum = pgEnum("ticket_category", [
  "SoilTesting",
  "LoanQuery",
  "MilkCollection",
  "Logistics",
  "PaymentIssue",
  "Other",
]);
export const refundStatusEnum = pgEnum("refund_status", ["Requested", "Approved", "Processed", "Rejected"]);
export const shipmentStatusEnum = pgEnum("shipment_status", ["Scheduled", "InTransit", "Delivered", "Delayed"]);
export const paymentStatusEnum = pgEnum("payment_status", ["Pending", "Completed", "Failed"]);

export const partners = pgTable("partners", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull().unique(),
  district: varchar("district", { length: 255 }).notNull(),
  taluka: varchar("taluka", { length: 255 }),
  tier: varchar("tier", { length: 100 }).default("Partner"),
  photoUrl: text("photo_url"),
  kycStatus: kycStatusEnum("kyc_status").default("Pending"),
  language: varchar("language", { length: 10 }).default("en"),
  theme: varchar("theme", { length: 20 }).default("system"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const farmers = pgTable("farmers", {
  id: serial("id").primaryKey(),
  partnerId: integer("partner_id").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  village: varchar("village", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  landSizeAcres: decimal("land_size_acres", { precision: 6, scale: 2 }),
  kycStatus: kycStatusEnum("kyc_status").default("Pending"),
  cropTypes: jsonb("crop_types").$type<string[]>(),
  bankAccount: text("bank_account"),
  photoUrl: text("photo_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const purchases = pgTable("purchases", {
  id: serial("id").primaryKey(),
  partnerId: integer("partner_id").notNull(),
  farmerId: integer("farmer_id").notNull(),
  cropType: varchar("crop_type", { length: 100 }).notNull(),
  grade: varchar("grade", { length: 50 }),
  quantityKg: decimal("quantity_kg", { precision: 10, scale: 2 }).notNull(),
  mspRate: decimal("msp_rate", { precision: 10, scale: 2 }).notNull(),
  totalValue: decimal("total_value", { precision: 12, scale: 2 }).notNull(),
  status: purchaseStatusEnum("status").default("Logged"),
  receiptUrl: text("receipt_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  partnerId: integer("partner_id").notNull(),
  farmerId: integer("farmer_id").notNull(),
  purchaseId: integer("purchase_id"),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  status: paymentStatusEnum("status").default("Pending"),
  method: varchar("method", { length: 50 }).default("Cashere"),
  paidAt: timestamp("paid_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const tickets = pgTable("tickets", {
  id: serial("id").primaryKey(),
  partnerId: integer("partner_id").notNull(),
  farmerId: integer("farmer_id"),
  category: ticketCategoryEnum("category").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  status: ticketStatusEnum("status").default("Open"),
  slaHours: integer("sla_hours").default(48),
  createdAt: timestamp("created_at").defaultNow(),
  resolvedAt: timestamp("resolved_at"),
});

export const refunds = pgTable("refunds", {
  id: serial("id").primaryKey(),
  partnerId: integer("partner_id").notNull(),
  purchaseId: integer("purchase_id").notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  reason: text("reason").notNull(),
  status: refundStatusEnum("status").default("Requested"),
  evidenceUrl: text("evidence_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const shipments = pgTable("shipments", {
  id: serial("id").primaryKey(),
  partnerId: integer("partner_id").notNull(),
  purchaseBatchId: integer("purchase_batch_id"),
  status: shipmentStatusEnum("status").default("Scheduled"),
  fromPincode: varchar("from_pincode", { length: 10 }),
  toPincode: varchar("to_pincode", { length: 10 }),
  driverName: varchar("driver_name", { length: 255 }),
  vehicleNumber: varchar("vehicle_number", { length: 50 }),
  eta: timestamp("eta"),
  deliveredAt: timestamp("delivered_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const activities = pgTable("activities", {
  id: serial("id").primaryKey(),
  partnerId: integer("partner_id").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  amount: decimal("amount", { precision: 12, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
});
