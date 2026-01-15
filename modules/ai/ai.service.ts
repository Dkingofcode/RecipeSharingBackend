import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const generateRecipe = async (ingredients: string[]) => {
  const prompt = `
Create a detailed recipe using these ingredients:
${ingredients.join(", ")}

Include:
- Title
- Ingredients
- Steps
- Cooking time
- Difficulty
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }]
  });

  return response.choices[0].message.content;
};
