import { Router, Request, Response } from "express";
import { books } from "../data/bookContent";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  return res.status(200).json(books);
});

// GET /api/books/:id - return one book by its 1-based catalog position
router.get("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0 || id > books.length) {
    return res.status(404).json({ message: "Book not found." });
  }

  return res.status(200).json(books[id - 1]);
});

export default router;
