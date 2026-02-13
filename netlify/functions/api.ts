// netlify/functions/api.ts
import { Handler } from "@netlify/functions";
import { z, ZodError } from "zod";
import { initializeDb } from "./db-init";
import * as schema from "@shared/schema";
import { api } from "@shared/routes";
import { eq, desc } from "drizzle-orm";
import {
  messages,
  skills,
  experiences,
  projects,
  type InsertMessage,
} from "@shared/schema";

let db: any;
let initialized = false;

// Storage implementation
class NetlifyStorage {
  async createMessage(insertMessage: InsertMessage) {
    try {
      const [message] = await db.insert(messages).values(insertMessage).returning();
      return message;
    } catch (e) {
      try {
        const values = { ...insertMessage, createdAt: new Date() } as any;
        await db.insert(messages).values(values);
        const rows = await db.select().from(messages).orderBy(desc(messages.id)).limit(1);
        return rows[0];
      } catch (err) {
        throw err;
      }
    }
  }

  async getSkills() {
    return await db.select().from(skills);
  }

  async getExperiences() {
    return await db.select().from(experiences);
  }

  async getProjects() {
    return await db.select().from(projects);
  }

  async seedData() {
    const existingSkills = await this.getSkills();
    if (existingSkills.length === 0) {
      await db.insert(skills).values([
        { name: "Java", category: "Backend", proficiency: 90 },
        { name: "C#", category: "Backend", proficiency: 85 },
        { name: ".NET Core", category: "Backend", proficiency: 85 },
        { name: "SQL", category: "Database", proficiency: 90 },
        { name: "PostgreSQL", category: "Database", proficiency: 80 },
        { name: "React", category: "Frontend", proficiency: 70 },
        { name: "TypeScript", category: "Frontend", proficiency: 75 },
        { name: "Git", category: "Tools", proficiency: 85 },
        { name: "Docker", category: "Tools", proficiency: 60 },
      ]);
    }

    const existingExp = await this.getExperiences();
    if (existingExp.length === 0) {
      await db.insert(experiences).values([
        {
          title: "System Engineer",
          company: "Tata Consultancy Services (TCS)",
          period: "2022 - Present",
          description:
            "Developing scalable enterprise applications using Java and .NET frameworks. Optimizing SQL queries for high-volume transaction processing. Collaborating with cross-functional teams to deliver high-quality software solutions.",
        },
      ]);
    }

    const existingProjects = await this.getProjects();
    if (existingProjects.length === 0) {
      await db.insert(projects).values([
        {
          title: "Enterprise Resource Planning System",
          description:
            "A comprehensive ERP solution for manufacturing clients, featuring inventory management, procurement, and financial modules.",
          techStack: ["Java", "Spring Boot", "Oracle SQL", "Angular"],
        },
        {
          title: "Financial Transaction Processor",
          description:
            "High-performance transaction processing engine capable of handling millions of requests per day with real-time reporting.",
          techStack: ["C#", ".NET Core", "SQL Server", "RabbitMQ"],
        },
        {
          title: "Legacy System Migration",
          description:
            "Led the migration of a legacy monolithic application to a microservices architecture, improving scalability and maintainability.",
          techStack: [".NET", "Azure", "SQL"],
        },
      ]);
    }
  }
}

let storage: NetlifyStorage;

async function initStorage() {
  if (!initialized) {
    db = await initializeDb();
    storage = new NetlifyStorage();
    await storage.seedData();
    initialized = true;
  }
}

const handler: Handler = async (event) => {
  try {
    await initStorage();

    const path = event.path || event.rawUrl || "";
    const method = event.httpMethod || "GET";

    // CORS headers
    const headers = {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (method === "OPTIONS") {
      return { statusCode: 200, headers };
    }

    // POST /api/messages
    if (method === "POST" && path.includes("/api/messages")) {
      try {
        const body = event.body ? JSON.parse(event.body) : {};
        const input = api.messages.create.input.parse(body);
        const message = await storage.createMessage(input);
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(message),
        };
      } catch (err) {
        if (err instanceof ZodError) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({
              message: err.errors[0].message,
              field: err.errors[0].path.join("."),
            }),
          };
        }
        throw err;
      }
    }

    // GET /api/skills
    if (method === "GET" && path.includes("/api/skills")) {
      const skills = await storage.getSkills();
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(skills),
      };
    }

    // GET /api/experiences
    if (method === "GET" && path.includes("/api/experiences")) {
      const experiences = await storage.getExperiences();
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(experiences),
      };
    }

    // GET /api/projects
    if (method === "GET" && path.includes("/api/projects")) {
      const projects = await storage.getProjects();
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(projects),
      };
    }

    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ message: "Not Found" }),
    };
  } catch (error) {
    console.error("Function error:", error);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "Internal Server Error",
        error: process.env.NODE_ENV === "development" ? String(error) : undefined,
      }),
    };
  }
};

export { handler };
