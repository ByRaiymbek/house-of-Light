import express from "express";
import path from "node:path";
import { mkdir, appendFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { products } from "./catalog.js";

const projectDirectory = path.dirname(fileURLToPath(import.meta.url));

export function createApp({ dataDirectory = path.join(projectDirectory, "..", "data") } = {}) {
  const app = express();
  app.use(express.json({ limit: "10kb" }));

  app.get("/api/health", (_request, response) => {
    response.json({ status: "ok" });
  });

  app.get("/api/products", (_request, response) => {
    response.json({ products });
  });

  app.post("/api/concierge", async (request, response, next) => {
    const { name, email, topic, message, phone = "" } = request.body ?? {};
    const normalized = {
      name: typeof name === "string" ? name.trim() : "",
      email: typeof email === "string" ? email.trim() : "",
      topic: typeof topic === "string" ? topic.trim() : "",
      message: typeof message === "string" ? message.trim() : "",
      phone: typeof phone === "string" ? phone.trim() : "",
    };

    const errors = {};
    if (normalized.name.length < 2 || normalized.name.length > 100) {
      errors.name = "Please enter your name.";
    }
    if (
      normalized.email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized.email)
    ) {
      errors.email = "Please enter a valid email address.";
    }
    if (!["Jewelry consultation", "An order", "Repairs & care", "Other"].includes(normalized.topic)) {
      errors.topic = "Please choose a topic.";
    }
    if (normalized.message.length < 10 || normalized.message.length > 2000) {
      errors.message = "Please enter a message between 10 and 2,000 characters.";
    }
    if (normalized.phone.length > 40) {
      errors.phone = "Please enter a shorter phone number.";
    }

    if (Object.keys(errors).length > 0) {
      response.status(400).json({ error: "Please review the highlighted fields.", fields: errors });
      return;
    }

    const inquiry = {
      id: randomUUID(),
      ...normalized,
      createdAt: new Date().toISOString(),
    };

    try {
      await mkdir(dataDirectory, { recursive: true });
      await appendFile(
        path.join(dataDirectory, "inquiries.jsonl"),
        `${JSON.stringify(inquiry)}\n`,
        "utf8",
      );
      response.status(201).json({
        inquiryId: inquiry.id,
        message: "Your note is with our concierge. We’ll be in touch shortly.",
      });
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/newsletter", async (request, response, next) => {
    const email = typeof request.body?.email === "string" ? request.body.email.trim() : "";
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      response.status(400).json({
        error: "Please enter a valid email address.",
        fields: { email: "Please enter a valid email address." },
      });
      return;
    }

    try {
      await mkdir(dataDirectory, { recursive: true });
      await appendFile(
        path.join(dataDirectory, "newsletter.jsonl"),
        `${JSON.stringify({ email, createdAt: new Date().toISOString() })}\n`,
        "utf8",
      );
      response.status(201).json({ message: "You’re on the list. À bientôt." });
    } catch (error) {
      next(error);
    }
  });

  app.use((error, _request, response, _next) => {
    if (error instanceof SyntaxError && "body" in error) {
      response.status(400).json({ error: "Request body must be valid JSON." });
      return;
    }
    console.error("Request failed:", error);
    response.status(500).json({ error: "We couldn’t complete that request. Please try again." });
  });

  return app;
}
