import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, test } from "node:test";
import { createApp } from "../server/app.js";

const temporaryDirectories = [];

afterEach(async () => {
  await Promise.all(
    temporaryDirectories.splice(0).map((directory) =>
      rm(directory, { recursive: true, force: true }),
    ),
  );
});

async function startTestServer() {
  const dataDirectory = await mkdtemp(path.join(os.tmpdir(), "maison-lumiere-"));
  temporaryDirectories.push(dataDirectory);
  const server = createApp({ dataDirectory }).listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const address = server.address();
  return {
    baseUrl: `http://127.0.0.1:${address.port}`,
    dataDirectory,
    close: () => new Promise((resolve, reject) =>
      server.close((error) => error ? reject(error) : resolve()),
    ),
  };
}

test("product endpoint returns the Maison collection", async () => {
  const server = await startTestServer();
  try {
    const response = await fetch(`${server.baseUrl}/api/products`);
    const result = await response.json();
    assert.equal(response.status, 200);
    assert.ok(result.products.length >= 1);
    assert.ok(result.products.every((product) => product.id && product.price > 0));
  } finally {
    await server.close();
  }
});

test("concierge endpoint validates input and persists accepted inquiries", async () => {
  const server = await startTestServer();
  try {
    const invalidResponse = await fetch(`${server.baseUrl}/api/concierge`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", email: "not-an-email" }),
    });
    assert.equal(invalidResponse.status, 400);
    assert.ok((await invalidResponse.json()).fields.message);

    const response = await fetch(`${server.baseUrl}/api/concierge`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Alex Martin",
        email: "alex@example.com",
        topic: "Jewelry consultation",
        message: "I would love help choosing a ring.",
      }),
    });
    const result = await response.json();
    const records = await readFile(path.join(server.dataDirectory, "inquiries.jsonl"), "utf8");
    const savedInquiry = JSON.parse(records.trim());
    assert.equal(response.status, 201);
    assert.ok(result.inquiryId);
    assert.equal(savedInquiry.email, "alex@example.com");
    assert.equal(savedInquiry.topic, "Jewelry consultation");
  } finally {
    await server.close();
  }
});

test("newsletter endpoint validates and persists subscriptions", async () => {
  const server = await startTestServer();
  try {
    const invalidResponse = await fetch(`${server.baseUrl}/api/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "invalid" }),
    });
    assert.equal(invalidResponse.status, 400);

    const response = await fetch(`${server.baseUrl}/api/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "reader@example.com" }),
    });
    const result = await response.json();
    const records = await readFile(path.join(server.dataDirectory, "newsletter.jsonl"), "utf8");
    assert.equal(response.status, 201);
    assert.match(result.message, /on the list/);
    assert.equal(JSON.parse(records.trim()).email, "reader@example.com");
  } finally {
    await server.close();
  }
});
