export const addComment = async (userId: string, recipeId: string, text: string) =>
  prisma.comment.create({
    data: { userId, recipeId, text }
  });
