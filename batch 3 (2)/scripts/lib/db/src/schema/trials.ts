import { pgTable, serial, text, timestamp, boolean, pgEnum } from "drizzle-orm/pg-core";

export const trialPlanEnum = pgEnum("trial_plan", ["starter", "professional", "enterprise"]);
export const trialStatusEnum = pgEnum("trial_status", ["active", "expired", "converted", "cancelled"]);

export const trialsTable = pgTable("trials", {
  id: serial("id").primaryKey(),
  organisationName: text("organisation_name").notNull(),
  contactName: text("contact_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  sector: text("sector").notNull(),
  country: text("country").notNull().default("Zambia"),
  plan: trialPlanEnum("plan").notNull().default("professional"),
  status: trialStatusEnum("status").notNull().default("active"),
  message: text("message"),
  startDate: timestamp("start_date").notNull().defaultNow(),
  endDate: timestamp("end_date").notNull(),
  convertedAt: timestamp("converted_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Trial = typeof trialsTable.$inferSelect;
export type NewTrial = typeof trialsTable.$inferInsert;
