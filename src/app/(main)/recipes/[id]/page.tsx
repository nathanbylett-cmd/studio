'use server';

import { notFound } from 'next/navigation';
import { RECIPES } from '@/lib/mock-data';
import { RecipeDisplay } from '@/components/recipe/recipe-display';
import { adjustRecipe } from '@/ai/flows/adjust-recipe';
import type { Recipe } from '@/lib/types';


type PageProps = {
  params: {
    id: string;
  };
};

async function adjustRecipeAction(recipe: Recipe, request: string): Promise<Recipe> {
  if (!request) return recipe;

  const adjustedRecipeResult = await adjustRecipe({
    recipe: {
      title: recipe.title,
      ingredients: recipe.ingredients.imperial, // Using imperial for now
      instructions: recipe.instructions,
    },
    request,
  });

  // Create a new recipe object with the adjusted values.
  // This is a simplified example; a real app would need more robust logic
  // to handle both metric and imperial, and merge other fields.
  const newRecipe: Recipe = {
    ...recipe,
    title: adjustedRecipeResult.title,
    // For simplicity, we are overwriting both with the same data.
    // A real implementation would need to handle conversion if necessary.
    ingredients: {
      imperial: adjustedRecipeResult.ingredients,
      metric: adjustedRecipeResult.ingredients, 
    },
    instructions: adjustedRecipeResult.instructions,
    description: adjustedRecipeResult.notes || recipe.description,
  };

  return newRecipe;
}


export default async function RecipePage({ params }: PageProps) {
  const recipe = RECIPES.find((r) => r.id === params.id);

  if (!recipe) {
    notFound();
  }

  return <RecipeDisplay recipe={recipe} adjustRecipeAction={adjustRecipeAction} />;
}
