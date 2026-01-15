import { Router } from "express";
import * as RecipeController from "./recipe.controller";
import { protect } from "../../middleware/auth.middleware";

const router = Router();

router.post("/", protect, RecipeController.create);
router.get("/", RecipeController.list);

export default router;
