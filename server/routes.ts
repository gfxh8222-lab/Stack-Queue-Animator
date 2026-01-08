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

  // Seed data function (simple check and insert)
  const seedData = async () => {
    const existing = await storage.getTopics();
    if (existing.length === 0) {
      await storage.createTopic({
        key: "stack",
        title: "Les Piles (Stacks)",
        description: "Une pile fonctionne sur le principe LIFO (Last In, First Out). Imaginez une pile d'assiettes : la dernière posée est la première retirée. Les opérations principales sont 'Empiler' (ajouter) et 'Dépiler' (retirer).",
        visualType: "vertical"
      });
      await storage.createTopic({
        key: "queue",
        title: "Les Files (Queues)",
        description: "Une file fonctionne sur le principe FIFO (First In, First Out). C'est comme une file d'attente au supermarché : le premier arrivé est le premier servi. Les opérations sont 'Enfiler' (ajouter à la fin) et 'Défiler' (retirer du début).",
        visualType: "horizontal"
      });
    }
  };

  seedData();

  return httpServer;
}
