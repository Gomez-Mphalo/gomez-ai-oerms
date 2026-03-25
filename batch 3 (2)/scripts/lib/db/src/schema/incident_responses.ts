import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";

export const incidentResponsesTable = pgTable("incident_responses", {
  id: serial("id").primaryKey(),
  incidentId: integer("incident_id").notNull(),
  actionType: text("action_type").notNull(), // investigation | communication | technical | legal | policy | escalation
  title: text("title").notNull(),
  description: text("description").notNull(),
  assignedTo: text("assigned_to").notNull(),
  status: text("status").notNull().default("pending"), // pending | in_progress | completed
  outcome: text("outcome"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type IncidentResponse = typeof incidentResponsesTable.$inferSelect;
export type NewIncidentResponse = typeof incidentResponsesTable.$inferInsert;
