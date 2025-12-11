'use server';

/**
 * @fileOverview This file defines a Genkit flow for adjusting a recipe based on user requests.
 *
 * - adjustRecipe - A function that takes a recipe and an adjustment request, returning a modified recipe.
 * - AdjustRecipeInput - The input type for the adjustRecipe function.
 * - AdjustRecipeOutput - The return type for the adjustRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustRecipeInputSchema = z.object({
  recipe: z.object({
    title: z.string(),
    ingredients: z.array(z.string()),
    instructions: z.array(z.string()),
  }),
  request: z.string().describe('The requested adjustment to the recipe (e.g., "make it gluten-free", "double the servings").'),
});
export type AdjustRecipeInput = z.infer<typeof AdjustRecipeInputSchema>;

const AdjustRecipeOutputSchema = z.object({
  title: z.string(),
  ingredients: z.array(z.string()),
  instructions: z.array(z.string()),
  notes: z.string().optional().describe('Notes about the adjustments made.'),
});
export type AdjustRecipeOutput = z.infer<typeof AdjustRecipeOutputSchema>;

export async function adjustRecipe(input: AdjustRecipeInput): Promise<AdjustRecipeOutput> {
  return adjustRecipeFlow(input);
}

const adjustRecipePrompt = ai.definePrompt({
  name: 'adjustRecipePrompt',
  input: {schema: AdjustRecipeInputSchema},
  output: {schema: AdjustRecipeOutputSchema},
  prompt: `You are an expert chef who modifies recipes based on user requests.
Adjust the following recipe based on the user's request.
Provide the full adjusted recipe. If you change ingredients, provide the new list.
If you change the instructions, provide the new full instructions.
Add notes about what you changed and why.

Original Recipe:
Title: {{{recipe.title}}}

Ingredients:
{{#each recipe.ingredients}}- {{{this}}}
{{/each}}

Instructions:
{{#each recipe.instructions}}{{@index}}. {{{this}}}
{{/each}}

User Request: {{{request}}}

Respond with the adjusted recipe in the specified format.`,
});

const adjustRecipeFlow = ai.defineFlow(
  {
    name: 'adjustRecipeFlow',
    inputSchema: AdjustRecipeInputSchema,
    outputSchema: AdjustRecipeOutputSchema,
  },
  async input => {
    const {output} = await adjustRecipePrompt(input);
    return output!;
  }
);
