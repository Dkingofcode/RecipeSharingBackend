import { prisma } from "../../config/prisma";

export const toggleLike = async (userId: string, recipeId: string) => {
  const existing = await prisma.like.findFirst({
    where: { userId, recipeId }
  });

  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } });
    return { liked: false };
  }

  await prisma.like.create({ data: { userId, recipeId } });
  return { liked: true };
};
