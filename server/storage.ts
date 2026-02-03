import { db } from "./db";
import {
  messages, skills, experiences, projects,
  type Message, type InsertMessage,
  type Skill, type Experience, type Project
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createMessage(message: InsertMessage): Promise<Message>;
  getSkills(): Promise<Skill[]>;
  getExperiences(): Promise<Experience[]>;
  getProjects(): Promise<Project[]>;
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(insertMessage).returning();
    return message;
  }

  async getSkills(): Promise<Skill[]> {
    return await db.select().from(skills);
  }

  async getExperiences(): Promise<Experience[]> {
    return await db.select().from(experiences);
  }

  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects);
  }

  async seedData(): Promise<void> {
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
          description: "Developing scalable enterprise applications using Java and .NET frameworks. Optimizing SQL queries for high-volume transaction processing. Collaborating with cross-functional teams to deliver high-quality software solutions.",
        },
      ]);
    }

    const existingProjects = await this.getProjects();
    if (existingProjects.length === 0) {
      await db.insert(projects).values([
        {
          title: "Enterprise Resource Planning System",
          description: "A comprehensive ERP solution for manufacturing clients, featuring inventory management, procurement, and financial modules.",
          techStack: ["Java", "Spring Boot", "Oracle SQL", "Angular"],
        },
        {
          title: "Financial Transaction Processor",
          description: "High-performance transaction processing engine capable of handling millions of requests per day with real-time reporting.",
          techStack: ["C#", ".NET Core", "SQL Server", "RabbitMQ"],
        },
        {
          title: "Legacy System Migration",
          description: "Led the migration of a legacy monolithic application to a microservices architecture, improving scalability and maintainability.",
          techStack: [".NET", "Azure", "SQL"],
        }
      ]);
    }
  }
}

export const storage = new DatabaseStorage();
