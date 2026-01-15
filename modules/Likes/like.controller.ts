import { Request, Response } from "express";
import * as LikeService from "./like.service";

export const likeRecipe = async (req: any, res: Response) => {
  const result = await LikeService.toggleLike(
    req.user.userId,
    req.params.recipeId
  );
  res.json(result);
};
