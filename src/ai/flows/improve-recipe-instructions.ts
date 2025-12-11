'use server';

/**
 * @fileOverview This file defines a Genkit flow for improving recipe instructions using AI.
 *
 * - improveRecipeInstructions - A function that enhances recipe instructions for clarity and engagement.
 * - ImproveRecipeInstructionsInput - The input type for the improveRecipeInstructions function, including the recipe instructions.
 * - ImproveRecipeInstructionsOutput - The return type for the improveRecipeInstructions function, providing the improved instructions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveRecipeInstructionsInputSchema = z.object({
  instructions: z
    .string()
    .describe('The original recipe instructions that need improvement.'),
});
export type ImproveRecipeInstructionsInput = z.infer<typeof ImproveRecipeInstructionsInputSchema>;

const ImproveRecipeInstructionsOutputSchema = z.object({
  improvedInstructions:
    z.string().describe('The improved recipe instructions, clear and engaging.'),
});
export type ImproveRecipeInstructionsOutput = z.infer<typeof ImproveRecipeInstructionsOutputSchema>;

export async function improveRecipeInstructions(
  input: ImproveRecipeInstructionsInput
): Promise<ImproveRecipeInstructionsOutput> {
  return improveRecipeInstructionsFlow(input);
}

const improveRecipeInstructionsPrompt = ai.definePrompt({
  name: 'improveRecipeInstructionsPrompt',
  input: {schema: ImproveRecipeInstructionsInputSchema},
  output: {schema: ImproveRecipeInstructionsOutputSchema},
  prompt: `You are an expert recipe editor.  Your job is to take a set of recipe instructions and make them more clear, concise, and engaging for home cooks.

Original Instructions:
{{instructions}}

Improved Instructions:`,
});

const improveRecipeInstructionsFlow = ai.defineFlow(
  {
    name: 'improveRecipeInstructionsFlow',
    inputSchema: ImproveRecipeInstructionsInputSchema,
    outputSchema: ImproveRecipeInstructionsOutputSchema,
  },
  async input => {
    const {output} = await improveRecipeInstructionsPrompt(input);
    return output!;
  }
);
