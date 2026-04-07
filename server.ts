import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock API Routes
  app.get("/api/stats", (req, res) => {
    res.json({
      totalProcessed: 1240582,
      misinfoRate: 8.4,
      processingSpeed: 12500,
      activeAlerts: 14
    });
  });

  app.get("/api/feed", (req, res) => {
    res.json([
      {
        id: "X9284-A",
        source: "Twitter",
        timestamp: "2 mins ago",
        content: "Reported miracle cure for viral outbreak spreading rapidly across encrypted messaging platforms in North Mumbai.",
        language: "Hindi",
        status: "flagged",
        risk: "high"
      },
      {
        id: "CB-102",
        source: "PTI News",
        timestamp: "5 mins ago",
        content: "Official statement regarding interest rate adjustments for the upcoming quarter. Matches source records.",
        language: "English",
        status: "verified",
        risk: "low"
      },
      {
        id: "FB-0021",
        source: "Facebook",
        timestamp: "8 mins ago",
        content: "Cluster of 12 similar posts regarding regional policy changes. NLP processing in progress.",
        language: "Hindi",
        status: "pending",
        risk: "medium"
      }
    ]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
