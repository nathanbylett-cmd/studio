/**
 * @fileOverview This file contains a Genkit flow that suggests a recipe title based on the provided ingredients and instructions.
 *
 * - suggestRecipeTitle - A function that takes ingredients and instructions as input and returns a suggested recipe title.
 * - SuggestRecipeTitleInput - The input type for the suggestRecipeTitle function.
 * - SuggestRecipeTitleOutput - The return type for the suggestRecipeTitle function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRecipeTitleInputSchema = z.object({
  ingredients: z.string().describe('A comma-separated list of ingredients.'),
  instructions: z.string().describe('The instructions for the recipe.'),
});
export type SuggestRecipeTitleInput = z.infer<typeof SuggestRecipeTitleInputSchema>;

const SuggestRecipeTitleOutputSchema = z.object({
  title: z.string().describe('A suggested title for the recipe.'),
});
export type SuggestRecipeTitleOutput = z.infer<typeof SuggestRecipeTitleOutputSchema>;

export async function suggestRecipeTitle(input: SuggestRecipeTitleInput): Promise<SuggestRecipeTitleOutput> {
  return suggestRecipeTitleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRecipeTitlePrompt',
  input: {schema: SuggestRecipeTitleInputSchema},
  output: {schema: SuggestRecipeTitleOutputSchema},
  prompt: `Suggest a creative and appealing title for a recipe based on the following ingredients and instructions.\n\nIngredients: {{{ingredients}}}\nInstructions: {{{instructions}}}\n\nTitle: `,
});

const suggestRecipeTitleFlow = ai.defineFlow(
  {
    name: 'suggestRecipeTitleFlow',
    inputSchema: SuggestRecipeTitleInputSchema,
    outputSchema: SuggestRecipeTitleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
