import { pgTable, serial, text, integer, boolean, timestamp, jsonb, real } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  titleEn: text("title_en").notNull(),
  brand: text("brand").notNull(),
  category: text("category").notNull(), // mice, keyboards, gpus, headsets, figures, digital, pc_builds, monitors
  price: integer("price").notNull(), // in ₪
  originalPrice: integer("original_price"), // in ₪
  discountPercent: integer("discount_percent").default(0),
  image: text("image").notNull(),
  inStock: boolean("in_stock").default(true).notNull(),
  stockQuantity: integer("stock_quantity").default(15).notNull(),
  rating: real("rating").default(5.0).notNull(),
  reviewCount: integer("review_count").default(24).notNull(),
  badge: text("badge"),
  description: text("description").notNull(),
  specs: jsonb("specs").$type<string[]>(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  isBuild: boolean("is_build").default(false).notNull(),
  buildTier: text("build_tier"), // budget, mid, pro, elite
  fpsEstimates: jsonb("fps_estimates").$type<{
    valorant?: string;
    warzone?: string;
    cyberpunk?: string;
    gta?: string;
    cs2?: string;
    fortnite?: string;
  }>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerEmail: text("customer_email"),
  city: text("city").notNull(),
  address: text("address").notNull(),
  notes: text("notes"),
  paymentMethod: text("payment_method").notNull(), // cash_on_delivery, jawwal_pay, palpay, credit_card
  items: jsonb("items").$type<{
    id: number;
    title: string;
    price: number;
    quantity: number;
    image: string;
  }[]>().notNull(),
  subtotal: integer("subtotal").notNull(),
  discount: integer("discount").default(0).notNull(),
  deliveryFee: integer("delivery_fee").notNull(),
  total: integer("total").notNull(),
  status: text("status").default("قيد التجهيز").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  productId: integer("product_id"),
  author: text("author").notNull(),
  city: text("city").notNull(),
  rating: integer("rating").default(5).notNull(),
  comment: text("comment").notNull(),
  verifiedPurchase: boolean("verified_purchase").default(true).notNull(),
  itemBought: text("item_bought"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const newsletter = pgTable("newsletter", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  discountCode: text("discount_code").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
