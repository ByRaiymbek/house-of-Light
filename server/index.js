import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { createServer as createViteServer } from "vite";
import { createApp } from "./app.js";

const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.PORT ?? 3000);
const app = createApp();

if (process.env.NODE_ENV === "production") {
  const distributionDirectory = path.join(projectDirectory, "dist");
  app.use(express.static(distributionDirectory));
  app.get("/{*splat}", (_request, response) => {
    response.sendFile(path.join(distributionDirectory, "index.html"));
  });
} else {
  const vite = await createViteServer({
    configFile: path.join(projectDirectory, "vite.config.js"),
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
}

app.listen(port, () => {
  console.log(`Maison Lumière is available at http://localhost:${port}`);
});
