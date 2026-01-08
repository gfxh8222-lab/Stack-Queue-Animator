import { db } from "./db";
import { topics, courses, type Topic, type InsertTopic, type Course, type InsertCourse } from "@shared/schema";

export interface IStorage {
  getTopics(): Promise<Topic[]>;
  createTopic(topic: InsertTopic): Promise<Topic>;
  getCourses(): Promise<Course[]>;
  createCourse(course: InsertCourse): Promise<Course>;
}

export class DatabaseStorage implements IStorage {
  async getTopics(): Promise<Topic[]> {
    return await db.select().from(topics);
  }

  async createTopic(topic: InsertTopic): Promise<Topic> {
    const [newTopic] = await db.insert(topics).values(topic).returning();
    return newTopic;
  }

  async getCourses(): Promise<Course[]> {
    return await db.select().from(courses);
  }

  async createCourse(course: InsertCourse): Promise<Course> {
    const [newCourse] = await db.insert(courses).values(course).returning();
    return newCourse;
  }
}

export const storage = new DatabaseStorage();
