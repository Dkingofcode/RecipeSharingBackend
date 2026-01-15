export const aiGenerateRecipe = async (req: any, res: Response) => {
  const recipe = await generateRecipe(req.body.ingredients);
  res.json({ recipe });
};
