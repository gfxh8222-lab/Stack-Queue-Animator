import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.topics.list.path, async (req, res) => {
    const topics = await storage.getTopics();
    res.json(topics);
  });

  app.get(api.courses.list.path, async (req, res) => {
    const courses = await storage.getCourses();
    res.json(courses);
  });

  // Seed data function
  const seedData = async () => {
    const existingTopics = await storage.getTopics();
    if (existingTopics.length === 0) {
      await storage.createTopic({
        key: "stack",
        title: "Les Piles (Stacks)",
        description: "Une pile fonctionne sur le principe LIFO (Last In, First Out).",
        category: "cs",
        visualType: "vertical"
      });
      await storage.createTopic({
        key: "queue",
        title: "Les Files (Queues)",
        description: "Une file fonctionne sur le principe FIFO (First In, First Out).",
        category: "cs",
        visualType: "horizontal"
      });
    }

    const existingCourses = await storage.getCourses();
    if (existingCourses.length === 0) {
      await storage.createCourse({
        title: "Mathématiques Fondamentales",
        description: "Explorez les bases de l'algèbre et de la géométrie.",
        category: "maths",
        icon: "Calculator",
        order: 1
      });
      await storage.createCourse({
        title: "Algorithmique",
        description: "Apprenez à résoudre des problèmes complexes par le code.",
        category: "cs",
        icon: "Code",
        order: 2
      });
    }
  };

  seedData();

  return httpServer;
}
