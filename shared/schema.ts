import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const topics = pgTable("topics", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(), // 'stack' or 'queue'
  title: text("title").notNull(),
  description: text("description").notNull(),
  visualType: text("visual_type").notNull(), // 'vertical' or 'horizontal'
});

export const insertTopicSchema = createInsertSchema(topics).omit({ id: true });

export type Topic = typeof topics.$inferSelect;
export type InsertTopic = z.infer<typeof insertTopicSchema>;
