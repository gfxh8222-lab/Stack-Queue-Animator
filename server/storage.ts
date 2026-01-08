import { db } from "./db";
import { topics, type Topic, type InsertTopic } from "@shared/schema";

export interface IStorage {
  getTopics(): Promise<Topic[]>;
  createTopic(topic: InsertTopic): Promise<Topic>;
}

export class DatabaseStorage implements IStorage {
  async getTopics(): Promise<Topic[]> {
    return await db.select().from(topics);
  }

  async createTopic(topic: InsertTopic): Promise<Topic> {
    const [newTopic] = await db.insert(topics).values(topic).returning();
    return newTopic;
  }
}

export const storage = new DatabaseStorage();
