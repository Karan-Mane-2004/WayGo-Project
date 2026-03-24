import { Router } from "express";
import {
  setHandler,
  getHandler,
  deleteHandler,
  msetHandler,
  mgetHandler,
  getByPrefixHandler,
} from "../controllers/kvController.js";

const router = Router();

// Generic KV endpoints (as requested)
router.post("/set", setHandler);
router.get("/get/:key", getHandler);
router.delete("/delete/:key", deleteHandler);
router.post("/mset", msetHandler);
router.post("/mget", mgetHandler);
router.get("/getByPrefix", getByPrefixHandler);

export default router;

