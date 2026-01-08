import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const topics = pgTable("topics", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(), 
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull().default("cs"), // Add default to avoid data loss push error
  visualType: text("visual_type").notNull(), 
});

export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  icon: text("icon").notNull(),
  order: integer("order").notNull(),
});

export const insertTopicSchema = createInsertSchema(topics).omit({ id: true });
export const insertCourseSchema = createInsertSchema(courses).omit({ id: true });

export type Topic = typeof topics.$inferSelect;
export type InsertTopic = z.infer<typeof insertTopicSchema>;
export type Course = typeof courses.$inferSelect;
export type InsertCourse = z.infer<typeof insertCourseSchema>;
