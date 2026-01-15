import { Request, Response } from "express";
import * as RecipeService from "./recipe.service";

export const create = async (req: any, res: Response) => {
  const recipe = await RecipeService.createRecipe(
    req.body,
    req.user.userId
  );
  res.status(201).json(recipe);
};

export const list = async (_: Request, res: Response) => {
  const recipes = await RecipeService.getAllRecipes();
  res.json(recipes);
};
