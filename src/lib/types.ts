export type Recipe = {
  id: string;
  title: string;
  description: string;
  keywords: string[];
  ingredients: {
    imperial: string[];
    metric: string[];
  };
  instructions: string[];
  prepTime: string;
  cookTime: string;
  servings: string;
  imageUrl: string;
  imageHint: string;
  rating: number;
};
