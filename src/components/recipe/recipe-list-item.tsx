import Image from 'next/image';
import type { Recipe } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock } from 'lucide-react';
import { StarRating } from './star-rating';

type RecipeListItemProps = {
  recipe: Recipe;
};

export function RecipeListItem({ recipe }: RecipeListItemProps) {
  return (
    <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-lg hover:bg-card/60">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-md">
            <Image
              src={recipe.imageUrl}
              alt={recipe.title}
              fill
              className="object-cover"
              data-ai-hint={recipe.imageHint}
            />
          </div>
          <div className="flex-1 space-y-1">
            <h3 className="font-headline text-lg font-semibold leading-snug">
              {recipe.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {recipe.description}
            </p>
            <div className="flex items-center gap-4 pt-1">
                <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{recipe.prepTime} Prep</span>
                    </Badge>
                    <Badge variant="secondary" className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{recipe.cookTime} Cook</span>
                    </Badge>
                </div>
                <StarRating rating={recipe.rating} iconSize={16} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
