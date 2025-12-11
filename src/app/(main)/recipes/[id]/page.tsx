import { notFound } from 'next/navigation';
import { RECIPES } from '@/lib/mock-data';
import { RecipeDisplay } from '@/components/recipe/recipe-display';

type PageProps = {
  params: {
    id: string;
  };
};

export default function RecipePage({ params }: PageProps) {
  const recipe = RECIPES.find((r) => r.id === params.id);

  if (!recipe) {
    notFound();
  }

  return <RecipeDisplay recipe={recipe} />;
}
