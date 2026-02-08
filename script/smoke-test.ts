process.env.DATABASE_URL = process.env.DATABASE_URL ?? "sqlite:./dev.db";

import express from "express";
import { createServer } from "http";
import supertest from "supertest";
import { registerRoutes } from "../server/routes";
import { api } from "@shared/routes";

async function run() {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  const httpServer = createServer(app);
  await registerRoutes(httpServer, app);

  const request = supertest(app as any);

  try {
    console.log("-> GET skills");
    const skillsRes = await request.get(api.skills.list.path).expect(200);
    console.log(`  skills: ${Array.isArray(skillsRes.body) ? skillsRes.body.length : typeof skillsRes.body}`);

    console.log("-> GET experiences");
    await request.get(api.experiences.list.path).expect(200);

    console.log("-> GET projects");
    await request.get(api.projects.list.path).expect(200);

    console.log("-> POST message invalid (expect 400)");
    await request.post(api.messages.create.path).send({ name: "Test" }).expect(400);

    console.log("-> POST message valid (expect 200)");
    const valid = { name: "Test", email: "test@example.com", message: "Hello" };
    const postRes = await request.post(api.messages.create.path).send(valid);
    if (postRes.status !== 200) {
      console.error("  POST failed status:", postRes.status);
      console.error("  body:", postRes.body);
      console.error("  text:", postRes.text);
      throw new Error(`POST failed with status ${postRes.status}`);
    }
    console.log("  message id:", postRes.body?.id ?? postRes.body);

    console.log("SMOKE TESTS PASSED");
    process.exit(0);
  } catch (err) {
    console.error("SMOKE TESTS FAILED", err);
    process.exit(1);
  }
}

run();
