import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import recipeRoutes from "./modules/recipes/recipe.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipeRoutes);

export default app;
