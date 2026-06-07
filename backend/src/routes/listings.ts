import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();
const router = Router();

const authenticate = async (req: any, res: any, next: any) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
  const token = auth.slice(7);
  try {
    const jwt = await import("jsonwebtoken");
    const payload = jwt.verify(token, process.env.JWT_SECRET || "change-me") as { userId: string };
    req.userId = payload.userId;
    next();
  } catch { res.status(401).json({ error: "Invalid token" }); }
};

const listingSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  category: z.string().default("clothing"),
  size: z.string().optional(),
  condition: z.string().default("good"),
  color: z.string().optional(),
  imageRefs: z.string().optional(),
});

router.use(authenticate);

router.get("/", async (req, res) => {
  const listings = await prisma.listing.findMany({ where: { status: "available" }, include: { user: { select: { id: true, name: true, location: true } } }, orderBy: { createdAt: "desc" }, take: 100 });
  res.json(listings);
});

router.get("/my", async (req, res) => {
  const listings = await prisma.listing.findMany({ where: { userId: req.userId } });
  res.json(listings);
});

router.post("/", async (req, res) => {
  try {
    const data = listingSchema.parse(req.body);
    const listing = await prisma.listing.create({ data: { userId: req.userId, ...data } });
    res.status(201).json(listing);
  } catch (err) { if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors }); res.status(500).json({ error: "Failed to create listing" }); }
});

export default router;
