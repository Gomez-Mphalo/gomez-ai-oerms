import { pgTable, serial, text, real, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const reputationScoresTable = pgTable("reputation_scores", {
  id: serial("id").primaryKey(),
  entityName: text("entity_name").notNull(),
  sector: text("sector").notNull(),
  score: real("score").notNull().default(75),
  trend: text("trend").notNull().default("stable"),
  activeIncidents: integer("active_incidents").notNull().default(0),
  resolvedIncidents: integer("resolved_incidents").notNull().default(0),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const insertReputationScoreSchema = createInsertSchema(reputationScoresTable).omit({ id: true, lastUpdated: true });
export type InsertReputationScore = z.infer<typeof insertReputationScoreSchema>;
export type ReputationScore = typeof reputationScoresTable.$inferSelect;
