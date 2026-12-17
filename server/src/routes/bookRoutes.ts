import { Router, Request, Response } from "express";
import { books } from "../data/bookContent";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  return res.status(200).json(books);
});

// GET /api/books/:id - return one book by its 1-based catalog position
router.get("/:id", (req: Request, res: Response) => {
 const id = Number(req.params.id);

if (!Number.isInteger(id) || id <= 0) {
  return res.status(400).json({
    message: "Invalid book ID"
  });
}

  return res.status(200).json(books[id - 1]);
});

export default router;
