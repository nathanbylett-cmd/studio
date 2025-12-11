'use server';

import { generateRecipeFromKeywords } from '@/ai/flows/generate-recipe-from-keywords';
import { z } from 'zod';

const FormSchema = z.object({
  keywords: z.string().min(1, 'Please provide at least one keyword.'),
  description: z.string().optional(),
});

type State = {
  recipe: {
    recipeName: string;
    ingredients: string;
    instructions: string;
    notes?: string;
  } | null;
  error: string | null;
};

export async function generateRecipeAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    keywords: formData.get('keywords'),
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      recipe: null,
      error: validatedFields.error.flatten().fieldErrors.keywords?.[0] || 'Invalid input.',
    };
  }

  try {
    const recipe = await generateRecipeFromKeywords(validatedFields.data);
    return { recipe, error: null };
  } catch (error) {
    console.error(error);
    return { recipe: null, error: 'Failed to generate recipe. Please try again.' };
  }
}
