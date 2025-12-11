import Image from 'next/image';
import type { Recipe } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock } from 'lucide-react';
import { StarRating } from '@/components/recipe/star-rating';

type RecipeCardProps = {
  recipe: Recipe;
};

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Card className="h-full overflow-hidden transition-shadow duration-300 hover:shadow-lg">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image
            src={recipe.imageUrl}
            alt={recipe.title}
            fill
            className="object-cover"
            data-ai-hint={recipe.imageHint}
          />
        </div>
        <div className="p-6 pb-2">
          <CardTitle className="font-headline text-xl leading-snug">
            {recipe.title}
          </CardTitle>
           <div className="mt-2">
            <StarRating rating={recipe.rating} iconSize={16} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 pt-2">
        <CardDescription className="line-clamp-2">
          {recipe.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Badge variant="secondary" className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          <span>{recipe.prepTime} Prep</span>
        </Badge>
        <Badge variant="secondary" className="ml-2 flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          <span>{recipe.cookTime} Cook</span>
        </Badge>
      </CardFooter>
    </Card>
  );
}
