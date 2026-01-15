import { prisma } from "../../config/prisma";

export const createRecipe = async (data: any, userId: string) => {
  return prisma.recipe.create({
    data: {
      ...data,
      authorId: userId
    }
  });
};

export const getAllRecipes = async () => {
  return prisma.recipe.findMany({
    include: { author: true }
  });
};
