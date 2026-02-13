import { db, pool } from "./db";
import {
  messages, skills, experiences, projects,
  type Message, type InsertMessage,
  type Skill, type Experience, type Project
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  createMessage(message: InsertMessage): Promise<Message>;
  getSkills(): Promise<Skill[]>;
  getExperiences(): Promise<Experience[]>;
  getProjects(): Promise<Project[]>;
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    try {
      const [message] = await db.insert(messages).values(insertMessage).returning();
      return message;
    } catch (e) {
      // some drivers (sqlite) don't support `returning()`; fallback to insert + fetch
      try {
        const values = { ...insertMessage, createdAt: new Date() } as any;
        await db.insert(messages).values(values);
        // If using better-sqlite3 driver, grab last_insert_rowid()
        if ((db as any).$client && typeof (db as any).$client.prepare === 'function') {
          const client = (db as any).$client;
          const row: any = client.prepare('SELECT last_insert_rowid() as id').get();
          const id = row?.id;
          if (id) {
            const rows = await db.select().from(messages).where(eq(messages.id, id));
            return rows[0] as Message;
          }
        }
        const rows = await db.select().from(messages).orderBy(desc(messages.id)).limit(1);
        return rows[0] as Message;
      } catch (err) {
        throw err;
      }
    }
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
    // Ensure tables exist (works for sqlite in-memory fallback and Postgres)
    try {
      if ((db as any).$client) {
        const client = (db as any).$client;
        client.exec(`
          CREATE TABLE IF NOT EXISTS skills (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            proficiency INTEGER DEFAULT 0
          );

          CREATE TABLE IF NOT EXISTS experiences (
            id INTEGER PRIMARY KEY,
            title TEXT NOT NULL,
            company TEXT NOT NULL,
            period TEXT NOT NULL,
            description TEXT NOT NULL
          );

          CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            tech_stack TEXT[],
            link TEXT
          );

          CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          );
        `);
      } else if (pool) {
        await pool.query(`
          CREATE TABLE IF NOT EXISTS skills (
            id serial PRIMARY KEY,
            name text NOT NULL,
            category text NOT NULL,
            proficiency integer DEFAULT 0
          );

          CREATE TABLE IF NOT EXISTS experiences (
            id serial PRIMARY KEY,
            title text NOT NULL,
            company text NOT NULL,
            period text NOT NULL,
            description text NOT NULL
          );

          CREATE TABLE IF NOT EXISTS projects (
            id serial PRIMARY KEY,
            title text NOT NULL,
            description text NOT NULL,
            tech_stack text[],
            link text
          );

          CREATE TABLE IF NOT EXISTS messages (
            id serial PRIMARY KEY,
            name text NOT NULL,
            email text NOT NULL,
            message text NOT NULL,
            created_at timestamp DEFAULT now()
          );
        `);
      }
    } catch (e) {
      // ignore table-creation errors for now
    }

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
