import express, { Request, Response } from "express";
import cors from "cors";
import bookRoutes from "./routes/bookRoutes";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/books", bookRoutes);

// JSON response for unknown routes
app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: "Endpoint not found." });
});

// Consistent JSON error handler
app.use(
  (err: unknown, _req: Request, res: Response, _next: express.NextFunction) => {
    console.error("Server error:", err);
    res.status(500).json({ message: "Internal server error." });
  }
);

app.listen(PORT, () => {
  console.log(`Library Book Catalog API is running at http://localhost:${PORT}`);
});
