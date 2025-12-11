'use server';
/**
 * @fileOverview An AI agent that generates a recipe from a list of keywords.
 *
 * - generateRecipeFromKeywords - A function that handles the recipe generation process.
 * - GenerateRecipeFromKeywordsInput - The input type for the generateRecipeFromKeywords function.
 * - GenerateRecipeFromKeywordsOutput - The return type for the generateRecipeFromKeywords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeFromKeywordsInputSchema = z.object({
  keywords: z.string().describe('A comma-separated list of keywords for the recipe.'),
  description: z.string().optional().describe('A description of the desired recipe.'),
});
export type GenerateRecipeFromKeywordsInput = z.infer<typeof GenerateRecipeFromKeywordsInputSchema>;

const GenerateRecipeFromKeywordsOutputSchema = z.object({
  recipeName: z.string().describe('The name of the generated recipe.'),
  ingredients: z.string().describe('A list of ingredients for the recipe.'),
  instructions: z.string().describe('Step-by-step instructions for preparing the recipe.'),
  notes: z.string().optional().describe('Additional notes or tips for the recipe.'),
});
export type GenerateRecipeFromKeywordsOutput = z.infer<typeof GenerateRecipeFromKeywordsOutputSchema>;

export async function generateRecipeFromKeywords(input: GenerateRecipeFromKeywordsInput): Promise<GenerateRecipeFromKeywordsOutput> {
  return generateRecipeFromKeywordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipeFromKeywordsPrompt',
  input: {schema: GenerateRecipeFromKeywordsInputSchema},
  output: {schema: GenerateRecipeFromKeywordsOutputSchema},
  prompt: `You are an expert chef specializing in creating recipes based on available ingredients.

  Based on the provided keywords and description, generate a complete recipe including the name, ingredients, instructions, and any additional notes.

  Keywords: {{{keywords}}}
  Description: {{{description}}}

  Recipe Name:
  Ingredients:
  Instructions:
  Notes: `,
});

const generateRecipeFromKeywordsFlow = ai.defineFlow(
  {
    name: 'generateRecipeFromKeywordsFlow',
    inputSchema: GenerateRecipeFromKeywordsInputSchema,
    outputSchema: GenerateRecipeFromKeywordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
