'use client';

import { useState, useTransition, useEffect } from 'react';
import Image from 'next/image';
import { Clock, Users, UtensilsCrossed, Sparkles, Loader2, Sun, Moon, Save } from 'lucide-react';
import type { Recipe } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { StarRating } from '@/components/recipe/star-rating';
import { useToast } from '@/hooks/use-toast';

type RecipeDisplayProps = {
  recipe: Recipe;
  adjustRecipeAction: (recipe: Recipe, request: string) => Promise<Recipe>;
};

type UnitSystem = 'imperial' | 'metric';
type Theme = 'light' | 'dark';

export function RecipeDisplay({ recipe: initialRecipe, adjustRecipeAction }: RecipeDisplayProps) {
  const [originalRecipe, setOriginalRecipe] = useState(initialRecipe);
  const [displayedRecipe, setDisplayedRecipe] = useState(initialRecipe);
  const [adjustedRecipe, setAdjustedRecipe] = useState<Recipe | null>(null);
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('imperial');
  const [theme, setTheme] = useState<Theme>('light');
  const [adjustment, setAdjustment] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  
  useEffect(() => {
    // Check for saved theme in local storage or user's system preference
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);


  const handleAdjustRecipe = () => {
    startTransition(async () => {
      const newRecipe = await adjustRecipeAction(originalRecipe, adjustment);
      setAdjustedRecipe(newRecipe);
      setDisplayedRecipe(newRecipe);
    });
  };

  const handleSaveAdjustments = () => {
    if (adjustedRecipe) {
      setOriginalRecipe(adjustedRecipe);
      setAdjustedRecipe(null); // Clear the adjusted recipe state
      toast({
        title: 'Recipe Saved!',
        description: 'Your adjustments have been saved for this session.',
      });
    }
  };
  
  const handleRatingChange = (newRating: number) => {
    // In a real app, this would save to a database.
    // Since this is a demo with mock data, we'll update the local state
    // and show a toast notification. The change will not persist if you
    // navigate away and come back.
    const updatedRecipe = {...displayedRecipe, rating: newRating};
    setDisplayedRecipe(updatedRecipe);
    if(originalRecipe.id === updatedRecipe.id) {
      setOriginalRecipe(updatedRecipe);
    }
    if (adjustedRecipe && adjustedRecipe.id === updatedRecipe.id) {
      setAdjustedRecipe(updatedRecipe);
    }

    console.log(`New rating for ${displayedRecipe.title}: ${newRating}`);
    toast({
      title: 'Rating Updated!',
      description: `You rated "${displayedRecipe.title}" ${newRating} star(s). This is a demo and will not be saved permanently.`,
    });
  }

  const recipe = displayedRecipe;

  const infoBadges = [
    { icon: Clock, label: 'Prep', value: recipe.prepTime },
    { icon: UtensilsCrossed, label: 'Cook', value: recipe.cookTime },
    { icon: Users, label: 'Serves', value: recipe.servings },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight font-headline">
            {recipe.title}
          </h1>
           <div className="mt-2">
            <StarRating rating={recipe.rating} onRatingChange={handleRatingChange} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Tabs
            value={unitSystem}
            onValueChange={(value) => setUnitSystem(value as UnitSystem)}
          >
            <TabsList>
              <TabsTrigger value="imperial">Imperial</TabsTrigger>
              <TabsTrigger value="metric">Metric</TabsTrigger>
            </TabsList>
          </Tabs>
          <Tabs
            value={theme}
            onValueChange={(value) => setTheme(value as Theme)}
          >
            <TabsList>
              <TabsTrigger value="light"><Sun className="h-4 w-4 mr-2"/>Light</TabsTrigger>
              <TabsTrigger value="dark"><Moon className="h-4 w-4 mr-2"/>Dark</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
      
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="adjustment">Adjust Recipe</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  id="adjustment"
                  name="adjustment"
                  placeholder="e.g., make it gluten-free, double the recipe"
                  value={adjustment}
                  onChange={(e) => setAdjustment(e.target.value)}
                />
                <Button onClick={handleAdjustRecipe} disabled={isPending}>
                  {isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  Adjust
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                  Let AI adjust the recipe for you.
              </p>
            </div>
             {adjustedRecipe && (
                <div className="p-4 bg-secondary rounded-md text-secondary-foreground">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold">Adjustments Ready</h4>
                      <p className="text-sm">Review the changes below and save them if you're happy.</p>
                    </div>
                    <Button onClick={handleSaveAdjustments} size="sm">
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </Button>
                  </div>
                </div>
              )}
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <div>
            <div className="relative aspect-[16/9] w-full">
            <Image
                src={recipe.imageUrl}
                alt={recipe.title}
                fill
                className="object-cover"
                data-ai-hint={recipe.imageHint}
            />
            </div>
        </div>
        <CardContent className="p-6 md:p-8">
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground">{recipe.description}</p>
            <div className="flex flex-wrap items-center gap-4">
              {infoBadges.map((badge) => (
                <div key={badge.label} className="flex items-center gap-2">
                  <badge.icon className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-sm font-medium">{badge.label}</div>
                    <div className="text-sm text-muted-foreground">{badge.value}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <Separator />

            <div className="grid gap-8 md:grid-cols-3">
              <div className="md:col-span-1">
                <h2 className="text-2xl font-bold font-headline mb-4">Ingredients</h2>
                <ul className="space-y-2">
                  {recipe.ingredients[unitSystem].map((ingredient, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-2 mt-1 block h-2 w-2 rounded-full bg-primary/50 shrink-0"></span>
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold font-headline mb-4">Instructions</h2>
                <ol className="space-y-4">
                  {recipe.instructions.map((step, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold shrink-0 mt-1">
                        {index + 1}
                      </div>
                      <p className="flex-1 pt-1">{step.replace(/^\d+\.\s*/, '')}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            
            {recipe.keywords.length > 0 && (
              <>
                <Separator />
                <div>
                  <h3 className="text-lg font-bold font-headline mb-2">Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {recipe.keywords.map(keyword => (
                      <Badge key={keyword} variant="secondary">{keyword}</Badge>
                    ))}
                  </div>
                </div>
              </>
            )}

          </div>
        </CardContent>
      </Card>
    </div>
  );
}
