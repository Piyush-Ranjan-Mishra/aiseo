import { Router } from "express";
import { CacheController } from "../controllers/cacheController";

const router = Router();

router.delete("/", CacheController.clear);
router.get("/status", CacheController.status);

export default router;
